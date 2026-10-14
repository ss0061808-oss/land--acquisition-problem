# LA Predict — Land Acquisition Delay Predictor

**SIH 2026 | Problem Statement ID: SIH26017 | Team: ZENFLUX**

AI-powered early warning and intervention system for land acquisition delays under the RFCTLARR Act, 2013.

---

## Live Demo

| Service | URL |
|---------|-----|
| **Frontend** | [https://land-acquisition-problem.vercel.app](https://land-acquisition-problem.vercel.app) |
| **Backend API** | [https://land-acquisition-problem-2.onrender.com](https://land-acquisition-problem-2.onrender.com) |
| **API Docs** | [https://land-acquisition-problem-2.onrender.com/docs](https://land-acquisition-problem-2.onrender.com/docs) |

> Note: Free backend may take 30–50 seconds to wake on first request.

---

## Problem

Land acquisition projects often face long delays due to legal disputes, compensation issues, R&R progress, and inter-department coordination. Officers need early signals — not after the delay has already happened.

---

## Solution

LA Predict estimates **delay risk (High / Medium / Low)** for each project using a trained ML model, shows **why** the risk is high (feature importance), and supports monitoring through dashboard, GIS map, and alerts.

---

## Features

- JWT authentication with role-based access (Admin / User)
- Executive risk dashboard (live data from PostgreSQL)
- AI risk prediction with explainable feature importance
- Project portfolio with filters
- Create project → automatic risk scoring
- GIS risk map (Leaflet)
- High-risk alerts (notification bell)

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React, Vite, Tailwind CSS, Leaflet |
| Backend | Python, FastAPI |
| Database | PostgreSQL (Neon) |
| ML | scikit-learn (Random Forest) |
| Auth | JWT |
| Deploy | Vercel (frontend), Render (backend) |
User Browser
→ React Frontend (Vercel)
→ FastAPI Backend (Render)
→ PostgreSQL (Neon)
→ ML Models (Random Forest)
text---

## Local Setup

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
Frontend
Bashcd frontend
npm install
npm run dev
Open: http://localhost:5173

Demo Flow

Login as Admin
Open Dashboard — portfolio risk summary
AI Prediction — enter parameters → Run → risk score + factors
GIS Map — location-wise risk
Create Project — save + auto risk score


Team
ZENFLUX · SIH 2026
text---

### 1C. Save + Push

```bash
cd "C:\Users\satya_hzo\OneDrive\Desktop\land- acquisition-problem"
git add README.md
git commit -m "Add professional project README"
git push
---

## Architecture


