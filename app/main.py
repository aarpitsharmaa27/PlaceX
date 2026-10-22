
import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers.auth import router as auth_router
from app.routers.companies import router as companies_router
from app.routers.interview_experiences import router as interview_experiences_router
from app.routers.interview_questions import router as interview_questions_router
from app.routers.ai_assistant import router as ai_assistant_router

app = FastAPI(
    title="PlaceX API",
    description="College Placement Intelligence Platform",
    version="0.2.0",
)

allowed_origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:5177",
    "http://127.0.0.1:5177",
]

frontend_origin = os.getenv("FRONTEND_ORIGIN", "").strip().rstrip("/")

if frontend_origin:
    allowed_origins.append(frontend_origin)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(companies_router)
app.include_router(auth_router)
app.include_router(interview_experiences_router)
app.include_router(interview_questions_router)
app.include_router(ai_assistant_router)


@app.get("/")
def root():
    return {"message": "Welcome to PlaceX API"}


@app.get("/health")
def health_check():
    return {"status": "ok"}
