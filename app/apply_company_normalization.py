import re

from database import SessionLocal
from models import CompanyAlias


def normalize_source_name(name: str) -> str:
    name = name.strip()

    # Remove content suffix
    name = re.sub(r"(?i)[_\s]*content$", "", name)

    # Normalize repeated whitespace
    name = re.sub(r"\s+", " ", name)

    return name.strip()


db = SessionLocal()

aliases = db.query(CompanyAlias).all()

updated = 0

for alias in aliases:
    candidate = normalize_source_name(alias.source_name)

    if candidate != alias.source_name:
        alias.canonical_name = candidate
        alias.status = "auto_cleaned"
        updated += 1

db.commit()
db.close()

print(f"Auto-cleaned {updated} company aliases.")