import json
from datetime import datetime
from pathlib import Path

from app.database import SessionLocal
from app.models import Company

INPUT_FILE = Path("data/company_enrichment.json")
BACKUP_DIR = Path("data/backups")
FIELDS = ("website", "industry", "description")


def is_blank(value):
    return value is None or not str(value).strip()


def main():
    if not INPUT_FILE.exists():
        raise FileNotFoundError(f"Missing file: {INPUT_FILE}")

    with INPUT_FILE.open("r", encoding="utf-8") as file:
        records = json.load(file)

    # Validate the entire input before changing anything.
    seen_names = set()

    for record in records:
        name = record.get("name")

        if not isinstance(name, str) or not name.strip():
            raise ValueError("Every record must have a company name.")

        if name in seen_names:
            raise ValueError(f"Duplicate company in input: {name}")

        seen_names.add(name)

        if record.get("verified") is not True:
            raise ValueError(
                f"Record is not marked verified: {name}"
            )

        if not record.get("source"):
            raise ValueError(f"Missing source URL for: {name}")

        for field in FIELDS:
            value = record.get(field)
            if value is not None and not isinstance(value, str):
                raise ValueError(
                    f"{field} must be a string or null for {name}"
                )

    db = SessionLocal()

    try:
        # Create a backup of the existing company records before updates.
        companies = db.query(Company).order_by(Company.id).all()

        BACKUP_DIR.mkdir(parents=True, exist_ok=True)
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        backup_file = BACKUP_DIR / f"companies_{timestamp}.json"

        backup_data = [
            {
                "id": company.id,
                "name": company.name,
                "website": company.website,
                "industry": company.industry,
                "description": company.description,
            }
            for company in companies
        ]

        with backup_file.open("x", encoding="utf-8") as file:
            json.dump(
                backup_data,
                file,
                ensure_ascii=False,
                indent=2,
            )

        print(f"Company-table backup saved: {backup_file}")
        print(f"Existing companies: {len(companies)}")

        updated_fields = 0
        unchanged_fields = 0
        not_found = []

        for record in records:
            name = record["name"].strip()

            company = (
                db.query(Company)
                .filter(Company.name == name)
                .first()
            )

            if company is None:
                not_found.append(name)
                print(f"NOT FOUND: {name}")
                continue

            print(f"\nProcessing: {company.name} (ID {company.id})")

            for field in FIELDS:
                current = getattr(company, field)
                proposed = record.get(field)

                if is_blank(current) and not is_blank(proposed):
                    setattr(company, field, proposed.strip())
                    updated_fields += 1
                    print(f"  UPDATED {field}")
                else:
                    unchanged_fields += 1
                    print(f"  KEPT existing/empty {field}")

        db.commit()

        print("\n========== IMPORT SUMMARY ==========")
        print(f"Fields updated: {updated_fields}")
        print(f"Fields left unchanged: {unchanged_fields}")
        print(f"Companies not found: {len(not_found)}")
        print("Database changes committed successfully.")

    except Exception:
        db.rollback()
        raise

    finally:
        db.close()


if __name__ == "__main__":
    main()
