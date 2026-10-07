from app.database import SessionLocal, engine, Base
from app.models.project import Project
from app.models.user import User
from app.core.security import hash_password
import random
from datetime import datetime, timedelta

DISTRICTS = [
    ("Pune", "Maharashtra"), ("Nagpur", "Maharashtra"), ("Nashik", "Maharashtra"),
    ("Lucknow", "Uttar Pradesh"), ("Kanpur", "Uttar Pradesh"), ("Varanasi", "Uttar Pradesh"),
    ("Jaipur", "Rajasthan"), ("Jodhpur", "Rajasthan"), ("Udaipur", "Rajasthan"),
    ("Patna", "Bihar"), ("Gaya", "Bihar"), ("Muzaffarpur", "Bihar")
]

PROJECT_TYPES = ["Highway", "Railway", "Irrigation", "Metro", "Airport", "Power Plant", "Smart City"]

def seed():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    # Check if already seeded
    if db.query(Project).count() > 0:
        print("Data already exists. Skipping seed.")
        db.close()
        return

    # Create admin user
    admin = User(
        name="Admin",
        email="admin@sih.com",
        password=hash_password("admin123"),
        role="Admin"
    )
    db.add(admin)

    # Create sample projects
    for i in range(1, 31):
        district, state = random.choice(DISTRICTS)
        project_type = random.choice(PROJECT_TYPES)
        
        land_area = round(random.uniform(10, 400), 1)
        affected = random.randint(20, 600)
        compensation = round(random.uniform(10, 95), 1)
        legal = random.randint(0, 5)
        approval = random.randint(30, 350)
        possession = round(random.uniform(5, 90), 1)
        rr = round(random.uniform(5, 80), 1)
        stakeholder = round(random.uniform(2, 9), 1)
        hist = round(random.uniform(0.15, 0.6), 2)

        risk_raw = (
            0.15 * (land_area / 500) +
            0.12 * (affected / 800) +
            0.20 * (1 - compensation / 100) +
            0.18 * min(legal / 5, 1) +
            0.12 * (approval / 400) +
            0.10 * (1 - possession / 100) +
            0.08 * (1 - rr / 100) +
            0.05 * (1 - stakeholder / 10)
        )
        risk_score = int(min(max(risk_raw * 100, 0), 100))
        
        if risk_score >= 70:
            category = "High"
        elif risk_score >= 40:
            category = "Medium"
        else:
            category = "Low"

        stages = ["Notification", "Survey", "Compensation", "Possession", "R&R"]
        stage = random.choice(stages)

        project = Project(
            project_id=f"LA-{1000 + i}",
            project_name=f"{project_type} Project {district}-{i}",
            district=district,
            state=state,
            project_type=project_type,
            land_area_ha=land_area,
            affected_families=affected,
            compensation_pct=compensation,
            legal_disputes=legal,
            approval_days=approval,
            possession_pct=possession,
            rr_progress=rr,
            stakeholder_score=stakeholder,
            historical_delay_rate=hist,
            current_stage=stage,
            risk_score=risk_score,
            delay_probability=float(risk_score),
            risk_category=category,
            estimated_delay_days=int(risk_score * 1.8),
            start_date=(datetime.now() - timedelta(days=random.randint(30, 400))).strftime("%Y-%m-%d")
        )
        db.add(project)

    db.commit()
    db.close()
    print("Seeded 30 projects + 1 admin user successfully!")

if __name__ == "__main__":
    seed()