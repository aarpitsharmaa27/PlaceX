from database import SessionLocal
from models import RawDocument, CompanyAlias


db = SessionLocal()

companies = (
    db.query(RawDocument.company)
    .distinct()
    .order_by(RawDocument.company)
    .all()
)

inserted = 0

for row in companies:
    source_name = row[0]

    existing = (
        db.query(CompanyAlias)
        .filter(CompanyAlias.source_name == source_name)
        .first()
    )

    if existing:
        continue

    alias = CompanyAlias(
        source_name=source_name,
        canonical_name=None,
        status="pending"
    )

    db.add(alias)
    inserted += 1

db.commit()
db.close()

print(f"Inserted {inserted} company aliases.")