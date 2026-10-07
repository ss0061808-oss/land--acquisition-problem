from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine, Base
from app.models import User, Project
from app.api import auth, projects, dashboard, predict

# Tables create
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Land Acquisition Delay Predictor",
    description="SIH - Predictive Analytics System",
    version="2.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
from app.api import auth, projects, dashboard, predict, alerts, retrain

app.include_router(auth.router)
app.include_router(projects.router)
app.include_router(dashboard.router)
app.include_router(predict.router)
app.include_router(alerts.router)
app.include_router(retrain.router)

@app.get("/")
def home():
    return {
        "message": "Land Acquisition Delay Predictor API is running",
        "status": "success",
        "database": "PostgreSQL Connected"
    }

@app.get("/health")
def health():
    return {"status": "ok"}