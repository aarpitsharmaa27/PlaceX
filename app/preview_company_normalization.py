import re

from database import SessionLocal
from models import CompanyAlias


def normalize_source_name(name: str) -> str:
    name = name.strip()

    # Fix spacing before "Content"
    name = re.sub(r"(?i)[_\s]*content$", "", name)

    # Normalize multiple spaces
    name = re.sub(r"\s+", " ", name)

    return name.strip()


db = SessionLocal()

aliases = db.query(CompanyAlias).order_by(CompanyAlias.id).all()

for alias in aliases:
    candidate = normalize_source_name(alias.source_name)

    print(f"{alias.source_name}  ->  {candidate}")

db.close()