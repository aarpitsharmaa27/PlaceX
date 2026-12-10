
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const API_BASE = (import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000").replace(/\/+$/, "");
const PAGE_SIZE = 10;

function InterviewQuestions() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const selectedCompanyId = searchParams.get("company_id") || "";

  const [company, setCompany] = useState(null);
  const [companies, setCompanies] = useState([]);
  const [questions, setQuestions] = useState([]);

  const [search, setSearch] = useState("");
  const [activeSearch, setActiveSearch] = useState("");
  const [selectedFilterCompany, setSelectedFilterCompany] =
    useState(selectedCompanyId);
  const [openAnswers, setOpenAnswers] = useState({});
  const [page, setPage] = useState(1);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadCompanies() {
      try {
        const response = await fetch(
          `${API_BASE}/companies/?page=1&limit=100`
        );

        if (!response.ok) {
          throw new Error("Failed to load companies.");
        }

        const data = await response.json();
        let allCompanies = data.items || [];
        const pages = Number(data.pages || 1);

        for (let currentPage = 2; currentPage <= pages; currentPage++) {
          const nextResponse = await fetch(
            `${API_BASE}/companies/?page=${currentPage}&limit=100`
          );

          if (!nextResponse.ok) {
            throw new Error("Failed to load all companies.");
          }

          const nextData = await nextResponse.json();
          allCompanies = allCompanies.concat(nextData.items || []);
        }

        if (!cancelled) {
          setCompanies(allCompanies);
        }
      } catch (err) {
        console.error("Companies loading error:", err);
      }
    }

    loadCompanies();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react/set-state-in-effect
    setSelectedFilterCompany(selectedCompanyId);
    setPage(1);
    setOpenAnswers({});
  }, [selectedCompanyId]);

  useEffect(() => {
    let cancelled = false;

    async function loadQuestions() {
      setLoading(true);
      setError("");

      try {
        const params = new URLSearchParams();
        params.set("page", String(page));
        params.set("limit", String(PAGE_SIZE));

        if (selectedCompanyId) {
          params.set("company_id", selectedCompanyId);
        }

        if (activeSearch) {
          params.set("search", activeSearch);
        }

        const response = await fetch(
          `${API_BASE}/interview-questions/?${params.toString()}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch interview questions.");
        }

        const data = await response.json();
        let companyData = null;

        if (selectedCompanyId) {
          const companyResponse = await fetch(
            `${API_BASE}/companies/${selectedCompanyId}`
          );

          if (!companyResponse.ok) {
            throw new Error("Company not found.");
          }

          companyData = await companyResponse.json();
        }

        if (cancelled) return;

        setCompany(companyData);
        setQuestions(data.items || []);
        setTotalQuestions(Number(data.total || 0));
        setTotalPages(Number(data.pages || data.total_pages || 0));
      } catch (err) {
        if (!cancelled) {
          console.error("Questions loading error:", err);
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadQuestions();

    return () => {
      cancelled = true;
    };
  }, [selectedCompanyId, page, activeSearch]);

  const companyNameById = useMemo(() => {
    return new Map(companies.map((item) => [String(item.id), item.name]));
  }, [companies]);

  function handleSearch(event) {
    event.preventDefault();
    setPage(1);
    setActiveSearch(search.trim());
    setOpenAnswers({});
  }

  function clearSearch() {
    setSearch("");
    setActiveSearch("");
    setPage(1);
    setOpenAnswers({});
  }

  function handleCompanyFilter(event) {
    const companyId = event.target.value;
    setSelectedFilterCompany(companyId);
    setPage(1);
    setOpenAnswers({});

    navigate(
      companyId
        ? `/questions?company_id=${encodeURIComponent(companyId)}`
        : "/questions"
    );
  }

  function toggleAnswer(questionId) {
    setOpenAnswers((previous) => ({
      ...previous,
      [questionId]: !previous[questionId],
    }));
  }

  function goToPage(newPage) {
    if (newPage < 1 || newPage > totalPages) return;

    setPage(newPage);
    setOpenAnswers({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function getPageNumbers() {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, index) => index + 1);
    }

    if (page <= 3) return [1, 2, 3, 4, 5];

    if (page >= totalPages - 2) {
      return [
        totalPages - 4,
        totalPages - 3,
        totalPages - 2,
        totalPages - 1,
        totalPages,
      ];
    }

    return [page - 2, page - 1, page, page + 1, page + 2];
  }

  if (loading) {
    return (
      <main className="questions-page">
        <div className="questions-state-card">
          <div className="questions-loading-spinner" />
          <h2>Preparing your questions</h2>
          <p>Loading interview preparation resources...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="questions-page">
        <div className="questions-state-card">
          <div className="questions-state-icon">!</div>
          <h2>Unable to load questions</h2>
          <p>{error}</p>
          <button
            className="questions-primary-button"
            onClick={() => window.location.reload()}
          >
            Try Again
          </button>
          <button
            className="questions-secondary-button"
            onClick={() => navigate(company ? `/companies/${company.id}` : "/")}
          >
            Go Back
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="questions-page">
      <div className="questions-shell">
        <button
          className="questions-back-button"
          onClick={() => navigate(company ? `/companies/${company.id}` : "/")}
        >
          <span aria-hidden="true">←</span>
          {company ? "Back to company" : "Back to home"}
        </button>

        <section className="questions-hero">
          <div className="questions-hero-copy">
            <span className="questions-eyebrow">
              <span className="questions-eyebrow-dot" />
              ZORVA / INTERVIEW PREPARATION
            </span>

            <h1>
              Interview <span>Questions</span>
              <span className="questions-title-period">.</span>
            </h1>

            <p>
              {company
                ? `Prepare for your ${company.name} interview with questions from the available placement preparation resources.`
                : "Explore interview questions from placement preparation resources and get ready for your next opportunity."}
            </p>

            <div className="questions-hero-tags">
              <span>Practice at your pace</span>
              <span>Review answers</span>
              <span>Prepare with confidence</span>
            </div>
          </div>

          <div className="questions-hero-art" aria-hidden="true">
            <div className="questions-art-orbit questions-art-orbit-one" />
            <div className="questions-art-orbit questions-art-orbit-two" />
            <div className="questions-art-card">
              <div className="questions-art-card-top">
                <span className="questions-art-dot" />
                <span className="questions-art-dot" />
                <span className="questions-art-dot" />
              </div>
              <div className="questions-art-number">Q.</div>
              <div className="questions-art-line questions-art-line-long" />
              <div className="questions-art-line" />
              <div className="questions-art-answer">
                <span>✓</span> Practice makes progress
              </div>
            </div>
            <div className="questions-art-floating">Interview prep</div>
          </div>
        </section>

        <section className="questions-stats" aria-label="Question statistics">
          <div className="questions-stat-icon">Q</div>
          <div className="questions-stat-copy">
            <strong>{totalQuestions.toLocaleString()}</strong>
            <span>Questions available</span>
          </div>
          <div className="questions-stat-divider" />
          <div className="questions-stat-copy questions-stat-context">
            <strong>{company ? company.name : "All companies"}</strong>
            <span>{company ? "Selected company" : "Question library"}</span>
          </div>
          <div className="questions-stat-page">
            <span className="questions-stat-page-dot" />
            {totalQuestions > 0 ? "Ready to practice" : "No questions yet"}
          </div>
        </section>

        <section className="questions-library">
          <div className="questions-library-heading">
            <div>
              <span className="questions-section-kicker">YOUR PREPARATION SPACE</span>
              <h2>Question library</h2>
              <p>Find a question, explore its details, and review available answers.</p>
            </div>
            <span className="questions-library-count">
              {totalQuestions.toLocaleString()} total
            </span>
          </div>

          <form className="questions-controls" onSubmit={handleSearch}>
            <div className="questions-search">
              <span className="questions-search-icon" aria-hidden="true">⌕</span>
              <input
                type="search"
                placeholder="Search interview questions..."
                aria-label="Search interview questions"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />

              {search && (
                <button
                  type="button"
                  className="clear-question-search"
                  onClick={clearSearch}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}

              <button type="submit" className="question-search-button">
                Search <span aria-hidden="true">→</span>
              </button>
            </div>
          </form>

          {!company && (
            <div className="questions-filter-row">
              <label htmlFor="question-company-filter">Company</label>
              <select
                id="question-company-filter"
                value={selectedFilterCompany}
                onChange={handleCompanyFilter}
              >
                <option value="">All companies</option>
                {companies.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
              {activeSearch && (
                <button
                  className="questions-reset-filter"
                  type="button"
                  onClick={clearSearch}
                >
                  Clear search ×
                </button>
              )}
            </div>
          )}

          <div className="questions-result-bar">
            <div>
              <span className="questions-result-label">Showing results for</span>
              <strong>
                {activeSearch ? `“${activeSearch}”` : "All available questions"}
              </strong>
            </div>
            <span className="questions-result-total">
              {totalQuestions.toLocaleString()}{" "}
              {totalQuestions === 1 ? "question" : "questions"}
            </span>
          </div>

          {questions.length === 0 ? (
            <div className="questions-empty">
              <div className="questions-empty-icon" aria-hidden="true">⌕</div>
              <h2>No questions found</h2>
              <p>
                {activeSearch
                  ? "Try a different keyword or clear your search to see more questions."
                  : "There are no questions available for this selection right now."}
              </p>
              {activeSearch && (
                <button className="questions-primary-button" onClick={clearSearch}>
                  Clear search
                </button>
              )}
            </div>
          ) : (
            <div className="question-grid">
              {questions.map((question, index) => {
                const answerOpen = Boolean(openAnswers[question.id]);
                const questionNumber = (page - 1) * PAGE_SIZE + index + 1;
                const questionCompany =
                  question.company_name ||
                  companyNameById.get(String(question.company_id)) ||
                  (company ? company.name : "Company information unavailable");

                return (
                  <article className="question-card" key={question.id}>
                    <div className="question-card-top">
                      <span className="question-number">
                        <span className="question-number-icon">Q</span>
                        QUESTION {String(questionNumber).padStart(2, "0")}
                      </span>
                      <span className="question-company-name">
                        {questionCompany}
                      </span>
                    </div>

                    <h2>{question.question || "Question text unavailable"}</h2>

                    {(question.round || question.topic) && (
                      <div className="question-meta">
                        {question.round && (
                          <span><b>Round</b> {question.round}</span>
                        )}
                        {question.topic && (
                          <span><b>Topic</b> {question.topic}</span>
                        )}
                      </div>
                    )}

                    <div className="answer-section">
                      {question.answer ? (
                        <>
                          <button
                            className="answer-toggle"
                            type="button"
                            aria-expanded={answerOpen}
                            onClick={() => toggleAnswer(question.id)}
                          >
                            <span>
                              <span className="answer-toggle-icon">✦</span>
                              {answerOpen ? "Hide answer" : "View answer"}
                            </span>
                            <span
                              className={`answer-arrow ${answerOpen ? "open" : ""}`}
                              aria-hidden="true"
                            >
                              ↓
                            </span>
                          </button>
                          {answerOpen && (
                            <div className="answer-content">{question.answer}</div>
                          )}
                        </>
                      ) : (
                        <div className="no-answer">
                          <span aria-hidden="true">ⓘ</span>
                          Answer is not available in the current dataset.
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {totalPages > 1 && questions.length > 0 && (
            <nav className="questions-pagination" aria-label="Question pages">
              <button
                className="questions-pagination-arrow"
                disabled={page === 1}
                onClick={() => goToPage(page - 1)}
                aria-label="Previous page"
              >
                ←
              </button>

              <div className="questions-page-numbers">
                {page > 3 && (
                  <>
                    <button
                      className="questions-page-number"
                      onClick={() => goToPage(1)}
                    >
                      1
                    </button>
                    <span className="questions-pagination-dots">…</span>
                  </>
                )}

                {getPageNumbers().map((pageNumber) => (
                  <button
                    key={pageNumber}
                    className={`questions-page-number ${
                      page === pageNumber ? "active" : ""
                    }`}
                    onClick={() => goToPage(pageNumber)}
                    aria-current={page === pageNumber ? "page" : undefined}
                  >
                    {pageNumber}
                  </button>
                ))}

                {page < totalPages - 2 && (
                  <>
                    <span className="questions-pagination-dots">…</span>
                    <button
                      className="questions-page-number"
                      onClick={() => goToPage(totalPages)}
                    >
                      {totalPages}
                    </button>
                  </>
                )}
              </div>

              <button
                className="questions-pagination-arrow"
                disabled={page === totalPages}
                onClick={() => goToPage(page + 1)}
                aria-label="Next page"
              >
                →
              </button>
            </nav>
          )}

          {totalPages > 0 && (
            <p className="questions-pagination-info">
              Page <strong>{page}</strong> of <strong>{totalPages}</strong>
            </p>
          )}
        </section>

        <footer className="questions-footer-note">
          <span className="questions-footer-check">✓</span>
          <p>
            <strong>Keep learning, one question at a time.</strong>
            <span>Use the available questions as a guide for your interview preparation.</span>
          </p>
        </footer>
      </div>
    </main>
  );
}

export default InterviewQuestions;
