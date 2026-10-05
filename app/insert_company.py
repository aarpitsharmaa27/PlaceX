from database import SessionLocal
from models import Company

db = SessionLocal()

company = Company(
    name="TCS",
    website="https://www.tcs.com",
    industry="Information Technology",
    description="Tata Consultancy Services"
)

db.add(company)
db.commit()
db.refresh(company)

print(f"Company created with ID: {company.id}")

db.close()