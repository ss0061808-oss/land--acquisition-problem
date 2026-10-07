from pydantic import BaseModel
from typing import Optional

class ProjectBase(BaseModel):
    project_name: str
    district: str
    state: str
    project_type: str
    land_area_ha: float
    affected_families: int
    compensation_pct: float = 0
    legal_disputes: int = 0
    approval_days: int = 0
    possession_pct: float = 0
    rr_progress: float = 0
    stakeholder_score: float = 5
    historical_delay_rate: float = 0.3
    current_stage: str = "Notification"

class ProjectCreate(ProjectBase):
    pass

class ProjectResponse(ProjectBase):
    id: int
    project_id: str
    risk_score: int
    delay_probability: float
    risk_category: str
    estimated_delay_days: int
    start_date: Optional[str] = None

    class Config:
        from_attributes = True