from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.database import get_db
from app.models.project import Project

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])

@router.get("/")
def get_dashboard(db: Session = Depends(get_db)):
    total = db.query(Project).count()
    high = db.query(Project).filter(Project.risk_category == "High").count()
    medium = db.query(Project).filter(Project.risk_category == "Medium").count()
    low = db.query(Project).filter(Project.risk_category == "Low").count()
    
    avg_risk = db.query(func.avg(Project.risk_score)).scalar() or 0

    top_high = db.query(Project).filter(Project.risk_category == "High")\
        .order_by(Project.risk_score.desc()).limit(5).all()

    district_stats = db.query(
        Project.district,
        func.avg(Project.risk_score).label("avg_risk"),
        func.count(Project.id).label("count")
    ).group_by(Project.district).order_by(func.avg(Project.risk_score).desc()).limit(10).all()

    stage_stats = db.query(
        Project.current_stage,
        func.avg(Project.risk_score).label("avg_risk"),
        func.count(Project.id).label("count")
    ).group_by(Project.current_stage).all()

    type_stats = db.query(
        Project.project_type,
        func.avg(Project.risk_score).label("avg_risk"),
        func.count(Project.id).label("count")
    ).group_by(Project.project_type).all()

    return {
        "summary": {
            "total_projects": total,
            "high_risk": high,
            "medium_risk": medium,
            "low_risk": low,
            "average_risk_score": round(float(avg_risk), 1)
        },
        "top_high_risk": [
            {
                "project_id": p.project_id,
                "project_name": p.project_name,
                "district": p.district,
                "risk_score": p.risk_score,
                "risk_category": p.risk_category,
                "current_stage": p.current_stage
            } for p in top_high
        ],
        "district_stats": [
            {"district": d[0], "avg_risk": round(float(d[1]), 1), "count": d[2]}
            for d in district_stats
        ],
        "stage_stats": [
            {"stage": s[0], "avg_risk": round(float(s[1]), 1), "count": s[2]}
            for s in stage_stats
        ],
        "type_stats": [
            {"type": t[0], "avg_risk": round(float(t[1]), 1), "count": t[2]}
            for t in type_stats
        ]
    }