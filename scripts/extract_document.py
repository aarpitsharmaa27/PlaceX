from pathlib import Path
from docx import Document


DATA_DIR = Path.home() / "Downloads" / "Placements"


def extract_docx(file_path: Path) -> str:
    document = Document(file_path)

    content = []

    # Extract paragraphs
    for paragraph in document.paragraphs:
        text = paragraph.text.strip()

        if text:
            content.append(text)

    # Extract tables
    for table in document.tables:
        for row in table.rows:
            row_data = []

            for cell in row.cells:
                text = cell.text.strip()

                if text:
                    row_data.append(text)

            if row_data:
                content.append(" | ".join(row_data))

    return "\n".join(content)


def main():
    company_dir = DATA_DIR / "DeltaX content"

    docx_files = sorted(company_dir.glob("*.docx"))

    if not docx_files:
        print("ERROR: No DOCX files found.")
        return

    file_path = docx_files[0]

    print(f"Reading: {file_path.name}")

    document = Document(file_path)

    print(f"Paragraphs found: {len(document.paragraphs)}")
    print(f"Tables found: {len(document.tables)}")

    text = extract_docx(file_path)

    print(f"Characters extracted: {len(text)}")

    print("\n--- Extracted Content Preview ---\n")
    print(text[:5000])


if __name__ == "__main__":
    main()