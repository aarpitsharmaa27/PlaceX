
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ENRICHMENT_FILE = ROOT / "data" / "company_enrichment.json"
REVIEW_FILE = ROOT / "data" / "company_enrichment_review.json"

# Official-site research based entries.
# Company names must match the database exactly.
BATCH = [
    {
        "name": "Servosys solution",
        "website": "https://www.servosys.com/",
        "industry": "Business Process Automation and Financial Technology",
        "description": (
            "Software company providing business process automation "
            "solutions, including digital lending and workflow automation."
        ),
        "verified": True,
        "source": "https://www.servosys.com/",
    },
    {
        "name": "ArguSoft",
        "website": "https://www.argusoft.com/",
        "industry": "Software Development and IT Services",
        "description": (
            "Software engineering company providing software development, "
            "testing, technical support, systems integration, and "
            "business automation services."
        ),
        "verified": True,
        "source": "https://www.argusoft.com/",
    },
    {
        "name": "Boldrocchi India Pvt Ltd",
        "website": "https://www.boldrocchigroup.com/india/",
        "industry": "Industrial Engineering and Manufacturing",
        "description": (
            "Industrial engineering and manufacturing business providing "
            "fans, blowers, compressors, and environmental pollution-control "
            "solutions for industrial applications."
        ),
        "verified": True,
        "source": "https://www.boldrocchigroup.com/india/",
    },
    {
        "name": "E6Data",
        "website": "https://e6data.com/",
        "industry": "Data Infrastructure and Cloud Computing",
        "description": (
            "Data infrastructure company developing a lakehouse compute "
            "engine for analytics, SQL processing, streaming, and AI workloads."
        ),
        "verified": True,
        "source": "https://e6data.com/",
    },
    {
        "name": "Hyundai Motors India Ltd (HMIL)",
        "website": "https://www.hyundai.com/in/en",
        "industry": "Automotive Manufacturing",
        "description": (
            "Hyundai Motor India manufactures and sells passenger vehicles "
            "and provides related mobility, service, and automotive solutions."
        ),
        "verified": True,
        "source": (
            "https://www.hyundai.com/in/en/hyundai-story/"
            "hyundai-motor-india/about-us"
        ),
    },
    {
        "name": "RTS Corporation (Revenue Technology Services)",
        "website": "https://www.rtscorp.com/",
        "industry": "Travel Technology and Revenue Management",
        "description": (
            "Technology and consulting company specializing in revenue "
            "management, dynamic pricing, planning, and related solutions "
            "for the travel and transportation industry."
        ),
        "verified": True,
        "source": "https://www.rtscorp.com/company/about-us/",
    },
]

# These names need review before being matched to a company.
REVIEW = [
    {
        "name": "314e Eorporation",
        "reason": (
            "Likely a spelling error for 314e, but confirm the original "
            "placement record before applying the match."
        ),
    },
    {
        "name": "Capagimini Exceller",
        "reason": (
            "Could refer to Capgemini or a specific hiring/program label. "
            "Confirm from the original placement document."
        ),
    },
    {
        "name": "Edifecs or Cotivit",
        "reason": (
            "Contains two possible company names. Do not choose one "
            "without checking the original source."
        ),
    },
    {
        "name": "Blue Bird India",
        "reason": (
            "Name is ambiguous; possible matches operate in different "
            "industries. Confirm the correct employer first."
        ),
    },
    {
        "name": "Accenture Visiting School Program26",
        "reason": (
            "Appears to be a hiring-program or folder label rather than "
            "a confirmed legal company name."
        ),
    },
    {
        "name": "ICONMA Associate Recruiter",
        "reason": (
            "May combine an employer name with a role title. Verify "
            "against the placement source."
        ),
    },
    {
        "name": "Markets and Market Research conctent",
        "reason": (
            "May be a company name combined with a content/program label. "
            "Confirm the intended entity."
        ),
    },
    {
        "name": "Fractal Analytics Inc",
        "reason": (
            "May be related to the existing Fractal Analytics record. "
            "Keep its separate database ID unchanged until confirmed."
        ),
    },
]


def load_json_list(path):
    if not path.exists():
        return []

    with path.open("r", encoding="utf-8") as file:
        data = json.load(file)

    if not isinstance(data, list):
        raise ValueError(
            f"{path} must contain a JSON list. "
            "No changes were made."
        )

    return data


def save_json(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8") as file:
        json.dump(data, file, indent=2, ensure_ascii=False)
        file.write("\n")


def main():
    existing = load_json_list(ENRICHMENT_FILE)

    # Index existing records by exact company name.
    by_name = {}
    for item in existing:
        if isinstance(item, dict) and item.get("name"):
            by_name[item["name"].strip().casefold()] = item

    added = 0
    merged = 0

    for new_item in BATCH:
        key = new_item["name"].strip().casefold()

        if key not in by_name:
            existing.append(new_item.copy())
            by_name[key] = existing[-1]
            added += 1
            continue

        # Never overwrite already populated enrichment values.
        current = by_name[key]
        for field in (
            "website",
            "industry",
            "description",
            "verified",
            "source",
        ):
            if current.get(field) in (None, ""):
                current[field] = new_item[field]
                merged += 1

    save_json(ENRICHMENT_FILE, existing)
    save_json(REVIEW_FILE, REVIEW)

    print("Batch 6 preparation complete.")
    print(f"Existing enrichment entries: {len(existing)}")
    print(f"New company entries added: {added}")
    print(f"Empty fields filled in existing JSON entries: {merged}")
    print(f"Review records written: {len(REVIEW)}")
    print(f"Enrichment file: {ENRICHMENT_FILE}")
    print(f"Review file: {REVIEW_FILE}")
    print()
    print("No database records were changed.")
    print("Next, run the preview command before applying any updates.")


if __name__ == "__main__":
    main()
