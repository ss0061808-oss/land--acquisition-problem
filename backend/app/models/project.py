from sqlalchemy import Column, Integer, String, Float, DateTime, Text
from sqlalchemy.sql import func
from app.database import Base

class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(String(50), unique=True, index=True, nullable=False)
    project_name = Column(String(200), nullable=False)
    district = Column(String(100), nullable=False)
    state = Column(String(100), nullable=False)
    project_type = Column(String(100), nullable=False)
    
    land_area_ha = Column(Float, nullable=False)
    affected_families = Column(Integer, nullable=False)
    compensation_pct = Column(Float, default=0)
    legal_disputes = Column(Integer, default=0)
    approval_days = Column(Integer, default=0)
    possession_pct = Column(Float, default=0)
    rr_progress = Column(Float, default=0)
    stakeholder_score = Column(Float, default=5)
    historical_delay_rate = Column(Float, default=0.3)
    
    current_stage = Column(String(50), default="Notification")
    risk_score = Column(Integer, default=0)
    delay_probability = Column(Float, default=0)
    risk_category = Column(String(20), default="Low")
    estimated_delay_days = Column(Integer, default=0)
    
    start_date = Column(String(20), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())