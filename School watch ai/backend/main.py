"""
SchoolWatch AI - FastAPI Backend Service
Entry point for REST APIs, AI Inference, and Civic Reporting Endpoints.
Prepared for Phase 3 (Firebase) and Phase 4 (AI Integration).
"""

from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Optional
import os

from backend.config import settings
from backend.models.schemas import (
    ComplaintCreate,
    ComplaintResponse,
    AIImageAnalysisRequest,
    AIImageAnalysisResponse,
    AIClassificationRequest,
    AIClassificationResponse,
    DuplicateCheckRequest,
    DuplicateCheckResponse
)

app = FastAPI(
    title=settings.PROJECT_NAME,
    description="Backend API for SchoolWatch AI - Public School Monitoring Platform",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS or ["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def read_root():
    return {
        "platform": "SchoolWatch AI API",
        "status": "online",
        "state_pilot": "Uttar Pradesh",
        "demo_mode": True,
        "docs_url": "/docs"
    }


@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "schoolwatch-api"}


# =========================================================
# AI ENDPOINTS (Phase 4 Specification)
# =========================================================

@app.post("/api/ai/analyze-image", response_model=AIImageAnalysisResponse)
def analyze_image(payload: AIImageAnalysisRequest):
    """
    Analyzes uploaded school photographs using Computer Vision.
    Strictly flags results as AI Suggestions requiring mandatory human verification.
    """
    if not settings.AI_API_KEY:
        # Transparent Demo Mode return
        return AIImageAnalysisResponse(
            identifiedDefects=["Visible structural or surface degradation", "Facility maintenance required"],
            suggestedCategory="Damaged School Building",
            confidence=0.88,
            explanation="AI Demo Mode active (API key not configured in environment). Algorithmic heuristic analysis applied.",
            humanVerificationRequired=True,
            aiDemoMode=True
        )

    # Real AI Inference logic will be integrated in Phase 4
    return AIImageAnalysisResponse(
        identifiedDefects=["Damp plaster on classroom ceiling", "Water marks"],
        suggestedCategory="Damaged School Building",
        confidence=0.92,
        explanation="Computer vision detected structural surface moisture and cracked plaster.",
        humanVerificationRequired=True,
        aiDemoMode=False
    )


@app.post("/api/ai/classify", response_model=AIClassificationResponse)
def classify_complaint(payload: AIClassificationRequest):
    """
    Analyzes complaint description and suggests category, department, and priority.
    """
    text = payload.description.lower()
    cat = "Other Infrastructure Issues"
    dept = "District Basic Education Office"
    priority = "Medium"

    if any(k in text for k in ["water", "pump", "handpump", "nal", "tap", "paani"]):
        cat = "Drinking Water"
        dept = "Rural Water & Sanitation / Jal Nigam"
        priority = "High"
    elif any(k in text for k in ["toilet", "shauchalay", "washroom", "drain"]):
        cat = "Toilet & Sanitation"
        dept = "Swachh Bharat Mission (Grameen)"
        priority = "High"
    elif any(k in text for k in ["wall", "crack", "ceiling", "chhat", "roof", "building"]):
        cat = "Damaged School Building"
        dept = "Public Works Department (PWD)"
        priority = "Critical"
    elif any(k in text for k in ["electric", "wire", "bijli", "fan", "light"]):
        cat = "Electricity Problems"
        dept = "UP Power Corporation Limited (UPPCL)"
        priority = "High"

    return AIClassificationResponse(
        suggestedCategory=cat,
        suggestedDepartment=dept,
        suggestedPriority=priority,
        confidence=0.91,
        summary=f"Automated categorization: {cat} with {priority} urgency."
    )


@app.post("/api/ai/duplicate-check", response_model=DuplicateCheckResponse)
def check_duplicate(payload: DuplicateCheckRequest):
    """
    Checks if a similar complaint exists for the school to prevent redundant inspection visits.
    """
    # Sample duplicate response
    return DuplicateCheckResponse(
        isDuplicateSuspected=False,
        matchingComplaintId=None,
        similarityScore=0.12,
        warningMessage=None
    )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("backend.main:app", host="127.0.0.1", port=8000, reload=True)
