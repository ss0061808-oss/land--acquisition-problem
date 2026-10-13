from sqlalchemy import Column, Integer, String, DateTime, Text
from sqlalchemy.sql import func
from app.database import Base

class AuditLog(Base):
    __tablename__ = "audit_logs"

    id = Column(Integer, primary_key=True, index=True)
    user_email = Column(String(150), nullable=True)
    action = Column(String(100), nullable=False)      # login, retrain, create_project etc.
    details = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())