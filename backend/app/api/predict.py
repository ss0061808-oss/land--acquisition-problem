from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from typing import List, Dict, Any
import joblib
import pandas as pd
import numpy as np
from pathlib import Path

router = APIRouter(prefix="/predict", tags=["Prediction"])

BASE_DIR = Path(__file__).resolve().parent.parent.parent
MODELS_DIR = BASE_DIR / "models"

regressor = None
classifier = None
feature_cols = None

def load_models():
    global regressor, classifier, feature_cols
    try:
        regressor = joblib.load(MODELS_DIR / "risk_regressor.joblib")
        classifier = joblib.load(MODELS_DIR / "risk_classifier.joblib")
        feature_cols = joblib.load(MODELS_DIR / "feature_cols.joblib")
        print("ML Models loaded successfully")
    except Exception as e:
        print(f"Could not load models: {e}")

load_models()

class ProjectInput(BaseModel):
    land_area_ha: float = Field(..., ge=0.1, le=2000)
    affected_families: int = Field(..., ge=0, le=5000)
    compensation_pct: float = Field(..., ge=0, le=100)
    legal_disputes: int = Field(..., ge=0, le=20)
    approval_days: int = Field(..., ge=1, le=1000)
    possession_pct: float = Field(..., ge=0, le=100)
    rr_progress: float = Field(..., ge=0, le=100)
    stakeholder_score: float = Field(..., ge=1, le=10)
    historical_delay_rate: float = Field(..., ge=0, le=1)

@router.post("/")
def predict_delay(data: ProjectInput):
    if regressor is None or classifier is None:
        raise HTTPException(status_code=503, detail="ML Models not loaded. Please train first.")

    features = {
        "land_area_ha": data.land_area_ha,
        "affected_families": data.affected_families,
        "compensation_pct": data.compensation_pct,
        "legal_disputes": data.legal_disputes,
        "approval_days": data.approval_days,
        "possession_pct": data.possession_pct,
        "rr_progress": data.rr_progress,
        "stakeholder_score": data.stakeholder_score,
        "historical_delay_rate": data.historical_delay_rate
    }

    X = pd.DataFrame([features])[feature_cols]

    risk_score = int(np.clip(regressor.predict(X)[0], 0, 100))
    risk_category = classifier.predict(X)[0]
    delay_probability = float(risk_score)

    # Feature importance from model
    importances = []
    for i, col in enumerate(feature_cols):
        importances.append({
            "feature": col,
            "label": col.replace("_", " ").title(),
            "importance": round(float(regressor.feature_importances_[i]), 4),
            "value": features[col]
        })
    importances = sorted(importances, key=lambda x: x["importance"], reverse=True)

    # Recommendations
    recs = []
    if data.compensation_pct < 60:
        recs.append("Accelerate compensation disbursement – low progress is a major delay driver.")
    if data.legal_disputes >= 2:
        recs.append("Prioritize legal dispute resolution. Engage specialized legal cell.")
    if data.approval_days > 180:
        recs.append("Approval timeline is prolonged. Escalate for fast-track clearance.")
    if data.possession_pct < 50:
        recs.append("Focus on land possession with district administration support.")
    if data.rr_progress < 40:
        recs.append("Strengthen Rehabilitation & Resettlement activities.")
    if data.stakeholder_score < 5:
        recs.append("Improve stakeholder engagement and communication.")
    if risk_score >= 70:
        recs.append("HIGH RISK: Immediate intervention required. Form special task force.")
    if not recs:
        recs.append("Project is on track. Continue regular monitoring.")

    stage_risks = {
        "Notification": round(max(20, 100 - data.approval_days / 4), 1),
        "Survey": round(min(90, 30 + data.legal_disputes * 8), 1),
        "Compensation": round(max(10, 100 - data.compensation_pct), 1),
        "Possession": round(max(15, 100 - data.possession_pct), 1),
        "R&R": round(max(10, 100 - data.rr_progress), 1)
    }

    return {
        "risk_score": risk_score,
        "delay_probability": delay_probability,
        "risk_category": risk_category,
        "estimated_delay_days": int(risk_score * 1.8),
        "feature_importance": importances,
        "recommendations": recs[:5],
        "stage_risks": stage_risks
    }