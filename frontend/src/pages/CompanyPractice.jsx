import { useMemo, useState } from "react";

import { buildPracticeSet, CORE_BEST_PRACTICES } from "./practiceData";

import "./CompanyPractice.css";

const STORAGE_KEY = "zorva-practice-progress";

function readProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function CompanyPractice({ company, questions }) {
  const items = useMemo(
    () => buildPracticeSet(company, questions),
    [company, questions]
  );

  const [openAnswers, setOpenAnswers] = useState({});
  const [progress, setProgress] = useState(readProgress);

  const companyProgress = progress[company?.id] || {};
  const practicedCount = items.filter(
    (item) => companyProgress[item.id]
  ).length;
  const progressPercent = items.length
    ? Math.round((practicedCount / items.length) * 100)
    : 0;

  const toggleAnswer = (id) => {
    setOpenAnswers((previous) => ({
      ...previous,
      [id]: !previous[id],
    }));
  };

  const togglePracticed = (id) => {
    setProgress((previous) => {
      const current = { ...(previous[company?.id] || {}) };

      if (current[id]) {
        delete current[id];
      } else {
        current[id] = true;
      }

      const next = { ...previous, [company?.id]: current };

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }

      return next;
    });
  };

  return (
    <section className="practice-block" aria-label="Practice questions">
      <div className="practice-heading">
        <span className="details-eyebrow">PRACTICE MODE</span>
        <h2>Practice questions for {company?.name || "this company"}</h2>
        <p>
          Real questions from past drives plus essential best-practice
          questions. Reveal the answer guide, learn the tip, and mark each
          one as practised.
        </p>
      </div>

      {items.length > 0 && (
        <div className="practice-progress">
          <div className="practice-progress-head">
            <strong>
              {practicedCount} / {items.length} practised
            </strong>
            <span>{progressPercent}%</span>
          </div>
          <div
            className="practice-progress-track"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progressPercent}
          >
            <span
              className="practice-progress-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      )}

      <div className="practice-list">
        {items.map((item, index) => {
          const isOpen = Boolean(openAnswers[item.id]);
          const isDone = Boolean(companyProgress[item.id]);

          return (
            <article
              key={item.id}
              className={`practice-card${isDone ? " is-practiced" : ""}`}
            >
              <div className="practice-card-top">
                <span className="practice-index">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="practice-tags">
                  {item.round && (
                    <span className="practice-tag">{item.round}</span>
                  )}
                  {item.topic && (
                    <span className="practice-tag">{item.topic}</span>
                  )}
                  <span
                    className={`practice-tag source ${
                      item.source === "company" ? "from-company" : ""
                    }`}
                  >
                    {item.source === "company"
                      ? "From past drives"
                      : "Best practice"}
                  </span>
                </div>
              </div>

              <h3 className="practice-question">{item.question}</h3>

              <div className="practice-tip">
                <span className="practice-tip-label">Best practice</span>
                <p>{item.tip}</p>
              </div>

              <div className="practice-actions">
                <button
                  type="button"
                  className="practice-reveal"
                  onClick={() => toggleAnswer(item.id)}
                  aria-expanded={isOpen}
                >
                  {isOpen ? "Hide answer" : "Show answer"}
                </button>

                <button
                  type="button"
                  className={`practice-done${isDone ? " is-done" : ""}`}
                  onClick={() => togglePracticed(item.id)}
                  aria-pressed={isDone}
                >
                  {isDone ? "✓ Practised" : "Mark as practised"}
                </button>
              </div>

              {isOpen && (
                <div className="practice-answer">
                  <span className="practice-answer-label">Answer guide</span>
                  <p>
                    {item.answer ||
                      "No saved answer for this question yet. Structure your response with a clear situation, the action you took, and the result."}
                  </p>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <div className="practice-core">
        <h3>Core best practices</h3>
        <ul>
          {CORE_BEST_PRACTICES.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default CompanyPractice;
