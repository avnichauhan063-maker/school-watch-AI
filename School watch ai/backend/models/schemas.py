"""
Pydantic Schemas for SchoolWatch AI Backend API
Validates complaints, AI processing requests, responses, and reports.
"""

from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime


class SchoolBase(BaseModel):
    id: str
    name: str
    udise: str
    state: str = "Uttar Pradesh"
    district: str
    block: str
    village: Optional[str] = None
    lat: Optional[float] = None
    lng: Optional[float] = None


class EvidenceItem(BaseModel):
    url: str
    caption: Optional[str] = None
    uploadedAt: Optional[str] = None


class AISuggestion(BaseModel):
    category: str
    urgency: str
    confidence: float
    note: str
    humanVerificationRequired: bool = True


class ActionLog(BaseModel):
    step: str
    date: str
    officer: str
    remarks: str


class ComplaintCreate(BaseModel):
    schoolName: str
    udise: str
    state: str = "Uttar Pradesh"
    district: str
    block: str
    village: Optional[str] = None
    category: str
    description: str
    dateObserved: Optional[str] = None
    priority: Optional[str] = "Medium"
    evidenceImages: Optional[List[EvidenceItem]] = []
    videoNote: Optional[str] = None
    lat: Optional[float] = None
    lng: Optional[float] = None
    isAnonymous: bool = False
    reporterName: Optional[str] = None
    reporterRole: Optional[str] = "Citizen"
    reporterPhone: Optional[str] = None


class ComplaintResponse(ComplaintCreate):
    id: str
    trackingToken: str
    status: str = "submitted"
    verificationStatus: str = "Pending Field Verification"
    verifiedBy: Optional[str] = None
    createdAt: datetime
    updatedAt: datetime
    aiSuggestions: Optional[AISuggestion] = None
    departmentAssigned: Optional[str] = None
    actionLogs: List[ActionLog] = []


class AIImageAnalysisRequest(BaseModel):
    imageUrl: str
    schoolId: Optional[str] = None


class AIImageAnalysisResponse(BaseModel):
    identifiedDefects: List[str]
    suggestedCategory: str
    confidence: float
    explanation: str
    humanVerificationRequired: bool = True
    aiDemoMode: bool = False


class AIClassificationRequest(BaseModel):
    description: str


class AIClassificationResponse(BaseModel):
    suggestedCategory: str
    suggestedDepartment: str
    suggestedPriority: str
    confidence: float
    summary: str


class DuplicateCheckRequest(BaseModel):
    schoolUdise: str
    category: str
    description: str


class DuplicateCheckResponse(BaseModel):
    isDuplicateSuspected: bool
    matchingComplaintId: Optional[str] = None
    similarityScore: float
    warningMessage: Optional[str] = None
