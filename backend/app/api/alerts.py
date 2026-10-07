from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.project import Project
from app.core.dependencies import require_officer_or_admin

router = APIRouter(prefix="/alerts", tags=["Alerts"])

@router.get("/")
def get_alerts(
    db: Session = Depends(get_db),
    current_user = Depends(require_officer_or_admin)
):
    high_risk = db.query(Project).filter(Project.risk_category == "High")\
        .order_by(Project.risk_score.desc()).all()

    alerts = []
    for p in high_risk:
        reasons = []
        if p.compensation_pct < 60:
            reasons.append("Low compensation progress")
        if p.legal_disputes >= 2:
            reasons.append("Multiple legal disputes")
        if p.approval_days > 180:
            reasons.append("Prolonged approval timeline")
        if p.possession_pct < 50:
            reasons.append("Slow possession progress")
        if p.rr_progress < 40:
            reasons.append("Delayed R&R progress")

        if not reasons:
            reasons.append("Overall high risk score")

        alerts.append({
            "id": p.id,
            "project_id": p.project_id,
            "project_name": p.project_name,
            "district": p.district,
            "state": p.state,
            "risk_score": p.risk_score,
            "risk_category": p.risk_category,
            "current_stage": p.current_stage,
            "reasons": reasons,
            "recommendation": f"Immediate attention required for {p.project_name}. Main issues: {', '.join(reasons[:2])}."
        })

    return {
        "total_alerts": len(alerts),
        "alerts": alerts
    }