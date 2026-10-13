from pydantic import BaseModel



class InterviewRoundResponse(BaseModel):
    id: int
    experience_id: int
    round_number: int | None = None
    round_name: str
    description: str | None = None
    questions: str | None = None

    model_config = {
        "from_attributes": True
    }


class InterviewExperienceResponse(BaseModel):
    id: int
    company_id: int
    company_name: str | None = None
    raw_document_id: int
    role: str | None = None
    year: int | None = None
    selection_status: str | None = None
    experience_text: str
    source_type: str

    model_config = {
        "from_attributes": True
    }


class InterviewExperienceDetailResponse(InterviewExperienceResponse):
    rounds: list[InterviewRoundResponse] = []

