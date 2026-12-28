# SchoolWatch AI — FastAPI Backend Architecture

This backend service powers the AI processing engine and administrative API layer for **SchoolWatch AI**.

## Directory Structure
```
backend/
├── main.py              # FastAPI application & route endpoints
├── config.py            # Environment settings (CORS, Firebase, AI keys)
├── requirements.txt     # Python dependencies
├── models/
│   └── schemas.py       # Pydantic schemas for complaints, AI requests, responses
└── README.md
```

## Endpoints Implemented for Phase 4
- `GET /` — API Status & Root Metadata
- `GET /health` — Health check endpoint
- `POST /api/ai/analyze-image` — Computer vision photo defect detection
- `POST /api/ai/classify` — NLP complaint classification & department mapping
- `POST /api/ai/duplicate-check` — Duplicate complaint similarity check

## Ethical AI Guarantees
1. Every output is strictly flagged with `humanVerificationRequired: true`.
2. AI suggestions never independently reject complaints or close work orders.
3. If no live AI provider API key is configured, the service responds with transparent `aiDemoMode: true` rather than simulated deception.

## Running Locally (Phase 4)
```bash
pip install -r backend/requirements.txt
uvicorn backend.main:app --reload --port 8000
```
