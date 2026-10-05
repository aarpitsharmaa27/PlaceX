from app.database import SessionLocal
from app.models import Company, CompanyAlias
db = SessionLocal()

aliases = (
    db.query(CompanyAlias)
    .filter(CompanyAlias.canonical_name.isnot(None))
    .order_by(CompanyAlias.id)
    .all()
)

inserted = 0
skipped = 0

for alias in aliases:
    name = alias.canonical_name.strip()

    existing = (
        db.query(Company)
        .filter(Company.name == name)
        .first()
    )

    if existing:
        skipped += 1
        continue

    company = Company(
        name=name
    )

    db.add(company)
    inserted += 1

db.commit()
db.close()

print(f"Companies inserted: {inserted}")
print(f"Companies skipped: {skipped}")