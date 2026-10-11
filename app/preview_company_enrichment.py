import json
from pathlib import Path

from app.database import SessionLocal
from app.models import Company

INPUT_FILE = Path("data/company_enrichment.json")


def is_blank(value):
    return value is None or not str(value).strip()


def main():
    if not INPUT_FILE.exists():
        raise FileNotFoundError(
            f"Enrichment file not found: {INPUT_FILE}"
        )

    with INPUT_FILE.open("r", encoding="utf-8") as file:
        records = json.load(file)

    db = SessionLocal()

    try:
        for record in records:
            name = record.get("name", "").strip()

            if not name:
                print("SKIP: Record has no company name.")
                continue

            company = (
                db.query(Company)
                .filter(Company.name == name)
                .first()
            )

            if company is None:
                print(f"\nNOT FOUND: {name}")
                continue

            print(f"\nCompany: {company.name}")
            print(f"ID: {company.id}")

            for field in ("website", "industry", "description"):
                proposed = record.get(field)
                current = getattr(company, field)

                if is_blank(current) and not is_blank(proposed):
                    print(f"  WILL FILL {field}: {proposed}")
                elif not is_blank(current):
                    print(f"  KEEP existing {field}: {current}")
                else:
                    print(f"  NO VALUE for {field}")

        print("\nPREVIEW COMPLETE — no database changes made.")

    finally:
        db.close()


if __name__ == "__main__":
    main()
