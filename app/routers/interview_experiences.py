from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.models import InterviewExperience, InterviewRound
from app.schemas.interview_experience import (
    InterviewExperienceResponse,
    InterviewExperienceDetailResponse,
    InterviewRoundResponse,
)


router = APIRouter(
    prefix="/interview-experiences",
    tags=["Interview Experiences"],
)


def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()


@router.get(
    "/",
    response_model=list[InterviewExperienceResponse],
)
def get_interview_experiences(
    db: Session = Depends(get_db),
):
    experiences = (
        db.query(InterviewExperience)
        .order_by(InterviewExperience.id)
        .all()
    )

    return experiences


@router.get(
    "/{experience_id}",
    response_model=InterviewExperienceDetailResponse,
)
def get_interview_experience(
    experience_id: int,
    db: Session = Depends(get_db),
):
    experience = (
        db.query(InterviewExperience)
        .filter(InterviewExperience.id == experience_id)
        .first()
    )

    if experience is None:
        raise HTTPException(
            status_code=404,
            detail="Interview experience not found",
        )

    rounds = (
        db.query(InterviewRound)
        .filter(InterviewRound.experience_id == experience_id)
        .order_by(InterviewRound.round_number)
        .all()
    )

    return {
        **{
            "id": experience.id,
            "company_id": experience.company_id,
            "raw_document_id": experience.raw_document_id,
            "role": experience.role,
            "year": experience.year,
            "selection_status": experience.selection_status,
            "experience_text": experience.experience_text,
            "source_type": experience.source_type,
        },
        "rounds": rounds,
    }


@router.get(
    "/{experience_id}/rounds",
    response_model=list[InterviewRoundResponse],
)
def get_interview_rounds(
    experience_id: int,
    db: Session = Depends(get_db),
):
    experience = (
        db.query(InterviewExperience)
        .filter(InterviewExperience.id == experience_id)
        .first()
    )

    if experience is None:
        raise HTTPException(
            status_code=404,
            detail="Interview experience not found",
        )

    rounds = (
        db.query(InterviewRound)
        .filter(InterviewRound.experience_id == experience_id)
        .order_by(InterviewRound.round_number)
        .all()
    )

    return rounds
