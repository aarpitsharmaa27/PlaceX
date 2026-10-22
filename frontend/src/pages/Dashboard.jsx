
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Dashboard.css";

const API_BASE = (
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000"
).replace(/\/+$/, "");

function Dashboard() {
  const [stats, setStats] = useState({
    companies: null,
    experiences: null,
  });
  const [recentExperiences, setRecentExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadDashboard() {
      try {
        setLoading(true);
        setError("");

        const [companiesResponse, experiencesResponse] =
          await Promise.all([
            fetch(`${API_BASE}/companies/?page=1&limit=1`),
            fetch(`${API_BASE}/interview-experiences/?page=1&limit=4`),
          ]);

        if (!companiesResponse.ok || !experiencesResponse.ok) {
          throw new Error(
            "Dashboard data load nahi ho paya. Backend running hai, ye check karo."
          );
        }

        const companiesData = await companiesResponse.json();
        const experiencesData = await experiencesResponse.json();

        const companies = Array.isArray(companiesData)
          ? companiesData
          : companiesData.items || [];

        const experiences = experiencesData.items || [];

        if (!cancelled) {
          setStats({
            companies:
              companiesData.total ??
              companiesData.total_items ??
              (Array.isArray(companiesData) ? companies.length : null),
            experiences:
              experiencesData.total ??
              experiencesData.total_items ??
              null,
          });

          setRecentExperiences(experiences);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadDashboard();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="dashboard-page">
      <section className="dashboard-welcome">
        <div>
          <span className="dashboard-eyebrow">PLACEX • YOUR CAREER SPACE</span>
          <h1>Your preparation starts here.</h1>
          <p>
            Explore companies, learn from interview experiences, and get ready
            for your next opportunity.
          </p>
        </div>

        <div className="dashboard-welcome-icon" aria-hidden="true">
          🎯
        </div>
      </section>

      <section className="dashboard-stats" aria-label="Platform statistics">
        <article className="dashboard-stat-card">
          <span className="dashboard-stat-icon">🏢</span>
          <div>
            <p>Companies</p>
            <strong>
              {loading ? "…" : stats.companies ?? "—"}
            </strong>
            <span>Explore employers</span>
          </div>
        </article>

        <article className="dashboard-stat-card">
          <span className="dashboard-stat-icon">📘</span>
          <div>
            <p>Interview experiences</p>
            <strong>
              {loading ? "…" : stats.experiences ?? "—"}
            </strong>
            <span>Learn from past candidates</span>
          </div>
        </article>

        <article className="dashboard-stat-card">
          <span className="dashboard-stat-icon">🤖</span>
          <div>
            <p>AI Assistant</p>
            <strong>Ready</strong>
            <span>Get help with preparation</span>
          </div>
        </article>
      </section>

      <section className="dashboard-section">
        <div className="dashboard-section-heading">
          <div>
            <span className="dashboard-eyebrow">GET STARTED</span>
            <h2>Your preparation toolkit</h2>
            <p>Pick a starting point and keep moving forward.</p>
          </div>
        </div>

        <div className="dashboard-actions-grid">
          <Link to="/companies" className="dashboard-action-card">
            <span className="dashboard-action-icon">🏢</span>
            <h3>Explore companies</h3>
            <p>Discover employers and learn about their opportunities.</p>
            <span className="dashboard-action-link">Browse companies →</span>
          </Link>

          <Link to="/experiences" className="dashboard-action-card">
            <span className="dashboard-action-icon">🗂️</span>
            <h3>Interview experiences</h3>
            <p>Understand interview rounds and learn from candidates.</p>
            <span className="dashboard-action-link">View experiences →</span>
          </Link>

          <Link to="/questions" className="dashboard-action-card">
            <span className="dashboard-action-icon">✍️</span>
            <h3>Practice questions</h3>
            <p>Review interview questions and strengthen your basics.</p>
            <span className="dashboard-action-link">Start practising →</span>
          </Link>

          <Link to="/ai-assistant" className="dashboard-action-card">
            <span className="dashboard-action-icon">✨</span>
            <h3>AI assistant</h3>
            <p>Ask for preparation guidance and interview practice help.</p>
            <span className="dashboard-action-link">Open assistant →</span>
          </Link>
        </div>
      </section>

      <section className="dashboard-section dashboard-recent-section">
        <div className="dashboard-section-heading dashboard-recent-heading">
          <div>
            <span className="dashboard-eyebrow">KEEP LEARNING</span>
            <h2>Recent interview experiences</h2>
            <p>Explore the latest entries available on PlaceX.</p>
          </div>
          <Link to="/experiences" className="dashboard-view-all">
            View all →
          </Link>
        </div>

        {loading && (
          <div className="dashboard-message">Loading experiences…</div>
        )}

        {!loading && error && (
          <div className="dashboard-message dashboard-error">
            <p>{error}</p>
            <button type="button" onClick={() => window.location.reload()}>
              Try again
            </button>
          </div>
        )}

        {!loading && !error && recentExperiences.length === 0 && (
          <div className="dashboard-message">
            No experiences found yet. Visit the experiences page to explore
            available content.
            <p>
              <Link to="/experiences">Explore experiences →</Link>
            </p>
          </div>
        )}

        {!loading && !error && recentExperiences.length > 0 && (
          <div className="dashboard-experience-list">
            {recentExperiences.map((experience) => (
              <article
                className="dashboard-experience-item"
                key={experience.id}
              >
                <div className="dashboard-experience-icon">📄</div>
                <div className="dashboard-experience-copy">
                  <h3>
                    {experience.title ||
                      experience.role ||
                      experience.position ||
                      `Interview experience #${experience.id}`}
                  </h3>
                  <p>
                    {experience.company_name ||
                      experience.company?.name ||
                      experience.company ||
                      "Company details available in the experience"}
                  </p>
                </div>
                <Link
                  to="/experiences"
                  className="dashboard-experience-link"
                >
                  Explore
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Dashboard;
