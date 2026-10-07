import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor, RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, accuracy_score
import joblib
import os
from app.database import SessionLocal
from app.models.project import Project

FEATURE_COLS = [
    "land_area_ha", "affected_families", "compensation_pct",
    "legal_disputes", "approval_days", "possession_pct",
    "rr_progress", "stakeholder_score", "historical_delay_rate"
]

def train_models():
    db = SessionLocal()
    projects = db.query(Project).all()
    db.close()

    if len(projects) < 10:
        print("Not enough data to train. Need at least 10 projects.")
        return False

    data = []
    for p in projects:
        data.append({
            "land_area_ha": p.land_area_ha,
            "affected_families": p.affected_families,
            "compensation_pct": p.compensation_pct,
            "legal_disputes": p.legal_disputes,
            "approval_days": p.approval_days,
            "possession_pct": p.possession_pct,
            "rr_progress": p.rr_progress,
            "stakeholder_score": p.stakeholder_score,
            "historical_delay_rate": p.historical_delay_rate,
            "risk_score": p.risk_score,
            "risk_category": p.risk_category
        })

    df = pd.DataFrame(data)
    X = df[FEATURE_COLS]
    y_score = df["risk_score"]
    y_cat = df["risk_category"]

    X_train, X_test, y_train, y_test = train_test_split(X, y_score, test_size=0.2, random_state=42)

    # Regressor
    reg = RandomForestRegressor(n_estimators=100, max_depth=8, random_state=42)
    reg.fit(X_train, y_train)
    mae = mean_absolute_error(y_test, reg.predict(X_test))
    print(f"Risk Score MAE: {mae:.2f}")

    # Classifier
    clf = RandomForestClassifier(n_estimators=100, max_depth=8, random_state=42)
    clf.fit(X_train, y_cat.loc[X_train.index])
    acc = accuracy_score(y_cat.loc[X_test.index], clf.predict(X_test))
    print(f"Risk Category Accuracy: {acc:.3f}")

    # Save models
    os.makedirs("models", exist_ok=True)
    joblib.dump(reg, "models/risk_regressor.joblib")
    joblib.dump(clf, "models/risk_classifier.joblib")
    joblib.dump(FEATURE_COLS, "models/feature_cols.joblib")

    print("Models trained and saved successfully!")
    return True

if __name__ == "__main__":
    train_models()