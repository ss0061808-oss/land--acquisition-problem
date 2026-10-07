from fastapi import APIRouter, Depends, HTTPException
from app.ml.train import train_models
from app.api.predict import load_models
from app.core.dependencies import require_admin
from app.database import SessionLocal
from app.utils.audit import log_action

router = APIRouter(prefix="/retrain", tags=["Retrain"])

@router.post("/")
def retrain_model(current_user = Depends(require_admin)):
    success = train_models()
    if not success:
        raise HTTPException(status_code=400, detail="Not enough data to retrain")
    
    load_models()

    db = SessionLocal()
    try:
        log_action(db, action="retrain", user_email=current_user.email, details="Model retrained with latest data")
    finally:
        db.close()
    
    return {
        "status": "success",
        "message": "Model retrained successfully with latest project data",
        "retrained_by": current_user.email
    }