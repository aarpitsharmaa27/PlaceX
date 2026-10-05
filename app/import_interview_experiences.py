import json

from app.database import SessionLocal
from app.models import InterviewExperience, InterviewRound


INPUT_FILE = "data/interview_experiences.jsonl"


def main():
    db = SessionLocal()

    experience_count = 0
    round_count = 0

    with open(INPUT_FILE, "r", encoding="utf-8") as file:
        for line in file:
            record = json.loads(line)

            experience = InterviewExperience(
                company_id=record["company_id"],
                raw_document_id=record["raw_document_id"],
                experience_text=record["experience_text"],
                source_type="student_submitted",
            )

            db.add(experience)
            db.flush()

            experience_count += 1

            for round_data in record["rounds"]:
                interview_round = InterviewRound(
                    experience_id=experience.id,
                    round_number=round_data["round_number"],
                    round_name=round_data["round_name"],
                    description=round_data["description"],
                )

                db.add(interview_round)
                round_count += 1

    db.commit()
    db.close()

    print("Interview experience import completed.")
    print(f"Experiences imported: {experience_count}")
    print(f"Rounds imported: {round_count}")


if __name__ == "__main__":
    main()