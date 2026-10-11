from pydantic import BaseModel


class InterviewQuestionResponse(BaseModel):
    id: int
    company_id: int
    company_name: str | None = None
    raw_document_id: int
    question: str
    answer: str | None = None
    round: str | None = None
    topic: str | None = None

    model_config = {
        "from_attributes": True
    }