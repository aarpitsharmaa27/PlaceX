
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import CompanyPractice from "./CompanyPractice";

const API_BASE = (
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000"
).replace(/\/+$/, "");

function getWebsiteUrl(website) {
  if (!website) return "";

  const value = website.trim();

  if (!value) return "";

  return /^https?:\/\//i.test(value)
    ? value
    : `https://${value}`;
}

function getLogoUrl(website) {
  const websiteUrl = getWebsiteUrl(website);

  if (!websiteUrl) return "";

  try {
    const hostname = new URL(websiteUrl).hostname;

    return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(
      hostname
    )}&sz=128`;
  } catch {
    return "";
  }
}

function CompanyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [company, setCompany] = useState(null);
  const [questionCount, setQuestionCount] = useState(0);
  const [practiceQuestions, setPracticeQuestions] = useState([]);
  const [experienceCount, setExperienceCount] = useState(0);
  const [logoFailed, setLogoFailed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadCompanyData() {
      try {
        setLoading(true);
        setError("");
        setCompany(null);
        setLogoFailed(false);

        const responses = await Promise.all([
          fetch(`${API_BASE}/companies/${id}`),
          fetch(
            `${API_BASE}/interview-questions/?company_id=${id}&page=1&limit=50`
          ),
          fetch(
            `${API_BASE}/interview-experiences/?company_id=${id}&page=1&limit=1`
          ),
        ]);

        const [
          companyResponse,
          questionsResponse,
          experiencesResponse,
        ] = responses;

        if (!companyResponse.ok) {
          throw new Error("Company not found.");
        }

        if (!questionsResponse.ok) {
          throw new Error("Could not load interview question count.");
        }

        if (!experiencesResponse.ok) {
          throw new Error("Could not load interview experience count.");
        }

        const [companyData, questionsData, experiencesData] =
          await Promise.all([
            companyResponse.json(),
            questionsResponse.json(),
            experiencesResponse.json(),
          ]);

        if (cancelled) return;

        setCompany(companyData);
        setQuestionCount(questionsData.total ?? 0);
        setPracticeQuestions(questionsData.items || []);
        setExperienceCount(experiencesData.total ?? 0);
      } catch (err) {
        if (!cancelled) {
          console.error("Company details error:", err);
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadCompanyData();

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <main className="company-details-page">
        <div className="company-details-state">
          <div className="loading-spinner" />
          <h2>Loading company...</h2>
          <p>Preparing company information and placement resources.</p>
        </div>
      </main>
    );
  }

  if (error || !company) {
    return (
      <main className="company-details-page">
        <div className="company-details-state company-details-error">
          <div className="error-icon">!</div>
          <h2>Unable to load company</h2>
          <p>{error || "Company information is unavailable."}</p>
          <button
            type="button"
            className="details-primary-button"
            onClick={() => navigate("/companies")}
          >
            ← Back to Companies
          </button>
        </div>
      </main>
    );
  }

  const websiteUrl = getWebsiteUrl(company.website);
  const logoUrl = getLogoUrl(company.website);
  const companyInitial = company.name?.trim()?.charAt(0)?.toUpperCase() || "C";

  return (
    <main className="company-details-page">
      <div className="details-container">
        <button
          type="button"
          className="back-button"
          onClick={() => navigate("/companies")}
        >
          <span aria-hidden="true">←</span> Back to Companies
        </button>

        <section className="company-profile-hero">
          <div className="company-profile-logo">
            {logoUrl && !logoFailed ? (
              <img
                src={logoUrl}
                alt={`${company.name} logo`}
                onError={() => setLogoFailed(true)}
              />
            ) : (
              <span>{companyInitial}</span>
            )}
          </div>

          <div className="company-profile-content">
            <span className="company-profile-label">COMPANY PROFILE</span>
            <h1>{company.name}</h1>
            <p>
              Explore company information, previous interview questions,
              and placement experiences collected in ZORVA.
            </p>
          </div>
        </section>

        <aside className="historical-notice">
          <span className="historical-notice-icon" aria-hidden="true">
            i
          </span>
          <div>
            <strong>Historical Placement Information</strong>
            <p>
              This information is based on available placement preparation
              material. Hiring processes, eligibility criteria, and
              requirements may change for future drives.
            </p>
          </div>
        </aside>

        <section className="company-stats" aria-label="Company statistics">
          <article className="company-stat-card">
            <div className="company-stat-icon" aria-hidden="true">
              ◈
            </div>
            <div className="company-stat-text">
              <span>INDUSTRY</span>
              <strong>{company.industry || "Not available"}</strong>
            </div>
          </article>

          <article className="company-stat-card">
            <div className="company-stat-icon" aria-hidden="true">
              ?
            </div>
            <div className="company-stat-text">
              <span>INTERVIEW QUESTIONS</span>
              <strong>{questionCount.toLocaleString()}</strong>
            </div>
          </article>

          <article className="company-stat-card">
            <div className="company-stat-icon experience-icon" aria-hidden="true">
              ↗
            </div>
            <div className="company-stat-text">
              <span>INTERVIEW EXPERIENCES</span>
              <strong>{experienceCount.toLocaleString()}</strong>
            </div>
          </article>
        </section>

        <section className="company-information-section">
          <div className="details-section-heading">
            <span className="details-eyebrow">AT A GLANCE</span>
            <h2>Company information</h2>
            <p>Key details available in the current ZORVA dataset.</p>
          </div>

          <div className="company-info-grid">
            <article className="company-info-item">
              <span className="company-info-label">COMPANY NAME</span>
              <strong>{company.name || "Not available"}</strong>
            </article>

            <article className="company-info-item">
              <span className="company-info-label">INDUSTRY</span>
              <strong>{company.industry || "Not available"}</strong>
            </article>

            <article className="company-info-item company-website-item">
              <span className="company-info-label">OFFICIAL WEBSITE</span>
              {websiteUrl ? (
                <a href={websiteUrl} target="_blank" rel="noopener noreferrer">
                  Visit company website
                  <span aria-hidden="true"> ↗</span>
                </a>
              ) : (
                <strong className="unavailable-value">Not available</strong>
              )}
            </article>
          </div>
        </section>

        <section className="description-card">
          <span className="details-eyebrow">ABOUT THE COMPANY</span>
          <h2>Company overview</h2>
          <p>
            {company.description ||
              "A company description has not yet been added to the current dataset. Company information can be updated as verified details become available."}
          </p>
        </section>

        <CompanyPractice company={company} questions={practiceQuestions} />

        <section className="preparation-section">
          <div className="preparation-heading">
            <span className="details-eyebrow">PREPARE SMARTER</span>
            <h2>Get ready for your interview</h2>
            <p>
              Learn from previously collected questions and candidate
              experiences to prepare for placement opportunities.
            </p>
          </div>

          <div className="company-actions">
            <article className="action-card enhanced-action-card">
              <div className="action-card-icon question-action-icon" aria-hidden="true">
                ?
              </div>

              <div className="action-card-content">
                <span className="action-card-label">PRACTICE</span>
                <h3>Interview questions</h3>
                <p>
                  Review available questions and practice topics reported
                  in previous placement preparation material.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    navigate(`/questions?company_id=${company.id}`)
                  }
                >
                  Explore questions <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>

            <article className="action-card enhanced-action-card">
              <div
                className="action-card-icon experience-action-icon"
                aria-hidden="true"
              >
                ↗
              </div>

              <div className="action-card-content">
                <span className="action-card-label">LEARN FROM OTHERS</span>
                <h3>Interview experiences</h3>
                <p>
                  Explore available candidate experiences and preparation
                  insights from previous placement material.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    navigate(`/experiences?company_id=${company.id}`)
                  }
                >
                  Read experiences <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          </div>
        </section>
      </div>
    </main>
  );
}

export default CompanyDetails;
