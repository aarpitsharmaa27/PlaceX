
from fastapi import FastAPI

from app.routers.companies import router as companies_router
from app.routers.interview_experiences import router as interview_experiences_router
from app.routers.interview_questions import router as interview_questions_router

app = FastAPI(
    title="PlaceX API",
    description="College Placement Intelligence Platform",
    version="0.1.0",
)


app.include_router(companies_router)
app.include_router(interview_experiences_router)
app.include_router(interview_questions_router)

@app.get("/")
def root():
    return {
        "message": "Welcome to PlaceX API"
    }


@app.get("/health")
def health_check():
    return {
        "status": "ok"
    }
