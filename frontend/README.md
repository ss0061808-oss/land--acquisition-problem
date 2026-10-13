# LA Predict – Frontend Only (SIH 2026)

React dashboard for Land Acquisition Delay Predictive Analytics.

## Run

```bash
cd frontend
npm install
npm run dev
```

Open: http://localhost:5173

## Pages

- `/` Dashboard
- `/projects` Projects list + filters
- `/prediction` AI Risk Analyzer
- `/gis` Geographic risk
- `/analytics` Correlations
- `/recommendations` Interventions
- `/reports` Downloadable reports
- `/data` Data management UI
- `/ml` Model info

## API later

POST http://localhost:8000/predict  
If offline, local fallback works.

Optional `.env`:
VITE_API_URL=http://localhost:8000
