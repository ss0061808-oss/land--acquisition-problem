from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.models.project import Project
from app.schemas.project import ProjectCreate, ProjectResponse
import random
from datetime import datetime

router = APIRouter(prefix="/projects", tags=["Projects"])

@router.get("/", response_model=List[ProjectResponse])
def get_all_projects(
    risk_category: Optional[str] = None,
    district: Optional[str] = None,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    query = db.query(Project)
    
    if risk_category:
        query = query.filter(Project.risk_category == risk_category)
    if district:
        query = query.filter(Project.district == district)
    
    return query.limit(limit).all()

@router.get("/{project_id}", response_model=ProjectResponse)
def get_project(project_id: str, db: Session = Depends(get_db)):
    project = db.query(Project).filter(Project.project_id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return project

@router.post("/", response_model=ProjectResponse)
def create_project(project: ProjectCreate, db: Session = Depends(get_db)):
    # Simple risk calculation
    risk_raw = (
        0.15 * (project.land_area_ha / 500) +
        0.12 * (project.affected_families / 800) +
        0.20 * (1 - project.compensation_pct / 100) +
        0.18 * min(project.legal_disputes / 5, 1) +
        0.12 * (project.approval_days / 400) +
        0.10 * (1 - project.possession_pct / 100) +
        0.08 * (1 - project.rr_progress / 100) +
        0.05 * (1 - project.stakeholder_score / 10)
    )
    risk_score = int(min(max(risk_raw * 100, 0), 100))
    
    if risk_score >= 70:
        risk_category = "High"
    elif risk_score >= 40:
        risk_category = "Medium"
    else:
        risk_category = "Low"
    
    new_project = Project(
        project_id=f"LA-{random.randint(1000, 9999)}",
        project_name=project.project_name,
        district=project.district,
        state=project.state,
        project_type=project.project_type,
        land_area_ha=project.land_area_ha,
        affected_families=project.affected_families,
        compensation_pct=project.compensation_pct,
        legal_disputes=project.legal_disputes,
        approval_days=project.approval_days,
        possession_pct=project.possession_pct,
        rr_progress=project.rr_progress,
        stakeholder_score=project.stakeholder_score,
        historical_delay_rate=project.historical_delay_rate,
        current_stage=project.current_stage,
        risk_score=risk_score,
        delay_probability=float(risk_score),
        risk_category=risk_category,
        estimated_delay_days=int(risk_score * 1.8),
        start_date=datetime.now().strftime("%Y-%m-%d")
    )
    
    db.add(new_project)
    db.commit()
    db.refresh(new_project)
    return new_project