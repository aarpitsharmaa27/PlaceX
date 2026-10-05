from pydantic import BaseModel


class CompanyResponse(BaseModel):
    id: int
    name: str
    website: str | None = None
    industry: str | None = None
    description: str | None = None

    model_config = {
        "from_attributes": True
    }
