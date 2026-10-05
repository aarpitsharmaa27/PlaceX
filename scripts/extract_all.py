import json
from pathlib import Path
from io import BytesIO

from docx import Document
from pptx import Presentation
import pymupdf
import pytesseract
from PIL import Image


DATA_DIR = Path.home() / "Downloads" / "Placements"

OUTPUT_FILE = Path("data/raw_documents.jsonl")
ERROR_FILE = Path("data/extraction_errors.jsonl")


def extract_docx(file_path):
    doc = Document(file_path)

    parts = []

    # Extract normal paragraphs
    for paragraph in doc.paragraphs:
        text = paragraph.text.strip()

        if text:
            parts.append(text)

    # Extract tables
    for table in doc.tables:
        for row in table.rows:
            row_text = []

            for cell in row.cells:
                text = cell.text.strip()

                if text:
                    row_text.append(text)

            if row_text:
                parts.append(" | ".join(row_text))

    return "\n".join(parts)


def extract_pdf(file_path):
    parts = []

    with pymupdf.open(file_path) as pdf:

        for page in pdf:

            # First try normal text extraction
            text = page.get_text("text").strip()

            if text:
                parts.append(text)

            else:
                # OCR fallback for image-based PDF pages
                pix = page.get_pixmap(dpi=200)

                image_bytes = pix.tobytes("png")

                image = Image.open(
                    BytesIO(image_bytes)
                )

                ocr_text = pytesseract.image_to_string(
                    image
                ).strip()

                if ocr_text:
                    parts.append(ocr_text)

    return "\n".join(parts)


def extract_pptx(file_path):
    presentation = Presentation(file_path)

    parts = []

    for slide in presentation.slides:

        for shape in slide.shapes:

            if hasattr(shape, "text"):

                text = shape.text.strip()

                if text:
                    parts.append(text)

    return "\n".join(parts)


def extract_file(file_path):

    extension = file_path.suffix.lower()

    if extension == ".docx":
        return extract_docx(file_path)

    elif extension == ".pdf":
        return extract_pdf(file_path)

    elif extension == ".pptx":
        return extract_pptx(file_path)

    else:
        raise ValueError(
            f"Unsupported file type: {extension}"
        )


def main():

    # Make sure data directory exists
    OUTPUT_FILE.parent.mkdir(
        parents=True,
        exist_ok=True
    )

    # Find supported files
    files = [
        path
        for path in DATA_DIR.rglob("*")
        if path.is_file()
        and not path.name.startswith("~$")
        and path.stat().st_size > 0
        and path.suffix.lower()
        in {".docx", ".pdf", ".pptx"}
    ]

    processed = 0
    failed = 0

    # Recreate output files on every run
    with open(
        OUTPUT_FILE,
        "w",
        encoding="utf-8"
    ) as output, open(
        ERROR_FILE,
        "w",
        encoding="utf-8"
    ) as error_output:

        for file_path in files:

            try:

                text = extract_file(file_path)

                record = {
                    "company": file_path.parent.name,
                    "file_name": file_path.name,
                    "file_type": file_path.suffix.lower().lstrip("."),
                    "source_path": str(file_path),
                    "text": text,
                }

                output.write(
                    json.dumps(
                        record,
                        ensure_ascii=False
                    ) + "\n"
                )

                processed += 1

            except Exception as error:

                error_record = {
                    "file": str(file_path),
                    "file_type": file_path.suffix.lower().lstrip("."),
                    "error": str(error),
                }

                error_output.write(
                    json.dumps(
                        error_record,
                        ensure_ascii=False
                    ) + "\n"
                )

                failed += 1

                print(
                    f"ERROR: {file_path}"
                )

                print(
                    f"       {error}"
                )

    print()
    print("Extraction completed.")
    print(f"Processed: {processed}")
    print(f"Failed: {failed}")
    print(f"Output: {OUTPUT_FILE}")
    print(f"Error log: {ERROR_FILE}")


if __name__ == "__main__":
    main()