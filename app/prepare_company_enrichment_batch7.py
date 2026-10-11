
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ENRICHMENT_FILE = ROOT / "data" / "company_enrichment.json"
REVIEW_FILE = ROOT / "data" / "company_enrichment_review.json"

BATCH = [
    {
        "name": "Elevate Services",
        "website": "https://elevate.law/",
        "industry": "Legal Services and Legal Technology",
        "description": (
            "Legal services and technology company providing consulting, "
            "legal operations, software, managed services, and AI-supported "
            "solutions for legal departments and law firms."
        ),
        "verified": True,
        "source": "https://elevate.law/",
    },
    {
        "name": "Vayavya Labs",
        "website": "https://www.vayavyalabs.com/",
        "industry": "Embedded Software and Semiconductor Engineering",
        "description": (
            "Engineering services company specializing in embedded software, "
            "silicon-to-system engineering, device drivers, automotive software, "
            "verification, and cybersecurity."
        ),
        "verified": True,
        "source": "https://www.vayavyalabs.com/",
    },
    {
        "name": "Vibracoustic India Private Limited",
        "website": "https://www.vibracoustic.com/",
        "industry": "Automotive Components and NVH Technology",
        "description": (
            "Automotive supplier developing vibration-control and noise, "
            "vibration, and harshness (NVH) solutions, including components "
            "for vehicle powertrains and chassis systems."
        ),
        "verified": True,
        "source": "https://www.vibracoustic.com/",
    },
    {
        "name": "EazyDiner Pvt. Ltd",
        "website": "https://www.eazydiner.com/",
        "industry": "Restaurant Technology and Online Reservations",
        "description": (
            "Digital restaurant discovery and dining platform offering "
            "restaurant reservations, dining deals, reviews, and payment "
            "and savings features."
        ),
        "verified": True,
        "source": "https://www.eazydiner.com/",
    },
    {
        "name": "Fenesta Building Systems",
        "website": "https://www.fenesta.com/",
        "industry": "Building Products and Manufacturing",
        "description": (
            "Building products company manufacturing and supplying uPVC "
            "and aluminium windows, doors, and related architectural solutions."
        ),
        "verified": True,
        "source": "https://www.fenesta.com/",
    },
    {
        "name": "JSW Group",
        "website": "https://www.jsw.in/",
        "industry": "Steel, Energy, Cement and Infrastructure",
        "description": (
            "Diversified Indian business group with operations across steel, "
            "energy, infrastructure, cement, paints, ventures, defence, "
            "and other businesses."
        ),
        "verified": True,
        "source": "https://www.jsw.in/",
    },
    {
        "name": "Navikenz Inc",
        "website": "https://navikenz.com/",
        "industry": "AI Consulting and Digital Engineering",
        "description": (
            "Technology and consulting company providing AI and machine "
            "learning services, digital engineering, business consulting, "
            "and data management solutions."
        ),
        "verified": True,
        "source": "https://navikenz.com/",
    },
    {
        "name": "Nearby Technologies Private Limited (Pay Nearby)",
        "website": "https://paynearby.in/",
        "industry": "FinTech and Digital Financial Services",
        "description": (
            "Indian fintech business enabling assisted digital financial "
            "services through a retail network, including digital payments, "
            "banking-related services, and utility payments."
        ),
        "verified": True,
        "source": "https://paynearby.in/",
    },
    {
        "name": "Unthinkable Solution",
        "website": "https://www.unthinkable.co/",
        "industry": "Software Engineering and Digital Product Development",
        "description": (
            "Software engineering company helping businesses build digital "
            "products and software solutions through product engineering, "
            "technology consulting, and dedicated engineering teams."
        ),
        "verified": True,
        "source": "https://www.unthinkable.co/",
    },
    {
        "name": "India YAMAHA Motor Pvt. Ltd",
        "website": "https://www.yamaha-motor-india.com/",
        "industry": "Automotive and Motorcycle Manufacturing",
        "description": (
            "Yamaha's Indian motorcycle business involved in the manufacture "
            "and sale of motorcycles, scooters, and related mobility products."
        ),
        "verified": True,
        "source": "https://www.yamaha-motor-india.com/",
    },
]

REVIEW_ADDITIONS = [
    {
        "name": "314e Eorporation",
        "reason": "Likely a misspelling; confirm the exact employer name.",
    },
    {
        "name": "Capagimini Exceller",
        "reason": "Could refer to Capgemini or a specific program/listing.",
    },
    {
        "name": "Edifecs or Cotivit",
        "reason": "Two possible employers are mentioned; confirmation needed.",
    },
    {
        "name": "ICONMA Associate Recruiter",
        "reason": "May combine an employer name with a role title.",
    },
    {
        "name": "SpringRple",
        "reason": "Possible spelling issue; exact company match not confirmed.",
    },
    {
        "name": "VARANK Tech Pvt Ltd",
        "reason": "Exact company identity and official website need confirmation.",
    },
    {
        "name": "Vimo",
        "reason": "Multiple possible companies use this name.",
    },
    {
        "name": "Virtulization Tech ltd",
        "reason": "Possible spelling error; exact entity not confirmed.",
    },
    {
        "name": "Accenture Visiting School Program26",
        "reason": "Appears to be a program/listing label rather than a company name.",
    },
    {
        "name": "A.p .Molar",
        "reason": "Could refer to A.P. Moller, but confirm the employer entity.",
    },
    {
        "name": "Blue Bird India",
        "reason": "Multiple businesses use similar names in different industries.",
    },
    {
        "name": "Fractal Analytics Inc",
        "reason": "May be an alias of the existing Fractal Analytics record.",
    },
    {
        "name": "Future First",
        "reason": "Name may refer to multiple unrelated organizations.",
    },
    {
        "name": "Groz Engineering",
        "reason": "Do not assume it is the same entity as Groz-Beckert.",
    },
    {
        "name": "Markets and Market Research conctent",
        "reason": "May contain a company name plus a content/program label.",
    },
    {
        "name": "Scaler Cntent",
        "reason": "Possible content/program label; confirm exact employer identity.",
    },
]


def load_list(path):
    if not path.exists():
        return []

    with path.open("r", encoding="utf-8") as f:
        data = json.load(f)

    if not isinstance(data, list):
        raise ValueError(f"{path} must contain a JSON list.")

    return data


def save_list(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
        f.write("\n")


def main():
    existing = load_list(ENRICHMENT_FILE)
    review = load_list(REVIEW_FILE)

    index = {
        item["name"].strip().casefold(): item
        for item in existing
        if isinstance(item, dict) and item.get("name")
    }

    added = 0
    merged = 0

    for entry in BATCH:
        key = entry["name"].strip().casefold()

        if key not in index:
            existing.append(entry.copy())
            index[key] = existing[-1]
            added += 1
        else:
            current = index[key]
            for field in (
                "website",
                "industry",
                "description",
                "verified",
                "source",
            ):
                if current.get(field) in (None, ""):
                    current[field] = entry[field]
                    merged += 1

    review_index = {
        item.get("name", "").strip().casefold()
        for item in review
        if isinstance(item, dict)
    }

    review_added = 0
    for entry in REVIEW_ADDITIONS:
        key = entry["name"].strip().casefold()
        if key not in review_index:
            review.append(entry)
            review_index.add(key)
            review_added += 1

    save_list(ENRICHMENT_FILE, existing)
    save_list(REVIEW_FILE, review)

    print("Batch 7 preparation complete.")
    print(f"Total enrichment entries: {len(existing)}")
    print(f"New enrichment entries added: {added}")
    print(f"Existing JSON fields filled: {merged}")
    print(f"New review items added: {review_added}")
    print(f"Review file total: {len(review)}")
    print("No database records were changed.")
    print("Next: run python -m app.preview_company_enrichment")


if __name__ == "__main__":
    main()
