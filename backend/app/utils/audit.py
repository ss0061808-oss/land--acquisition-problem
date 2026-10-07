from sqlalchemy.orm import Session
from app.models.audit import AuditLog

def log_action(db: Session, action: str, user_email: str = None, details: str = None):
    log = AuditLog(
        user_email=user_email,
        action=action,
        details=details
    )
    db.add(log)
    db.commit()