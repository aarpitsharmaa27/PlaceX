import { useEffect, useState } from "react";
import "./Admin.css";

const API_BASE = (
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000"
).replace(/\/+$/, "");

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString();
}

function Admin() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadUsers() {
      setLoading(true);
      setError("");

      const token = sessionStorage.getItem("zorva_access_token");

      if (!token) {
        setError("Please log in with an admin account to view this page.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`${API_BASE}/admin/users`, {
          headers: { Authorization: `Bearer ${token}` },
          signal: controller.signal,
        });

        if (response.status === 401) {
          throw new Error("Your session expired. Please log in again.");
        }

        if (response.status === 403) {
          throw new Error("This account does not have admin access.");
        }

        if (!response.ok) {
          throw new Error("Could not load users right now.");
        }

        const payload = await response.json();
        setData(payload);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(
            err instanceof TypeError
              ? "Cannot connect to ZORVA server."
              : err.message || "Something went wrong."
          );
        }
      } finally {
        setLoading(false);
      }
    }

    loadUsers();

    return () => controller.abort();
  }, [reloadKey]);

  return (
    <main className="admin-page">
      <header className="admin-header">
        <div>
          <span className="admin-eyebrow">ADMIN CONSOLE</span>
          <h1>Users &amp; logins</h1>
          <p>Track who has signed up and who has logged in.</p>
        </div>

        <button
          type="button"
          className="admin-refresh"
          onClick={() => setReloadKey((value) => value + 1)}
          disabled={loading}
        >
          {loading ? "Loading..." : "Refresh"}
        </button>
      </header>

      {error && (
        <p className="admin-error" role="alert">
          {error}
        </p>
      )}

      {data && (
        <>
          <section className="admin-stats" aria-label="Login summary">
            <article className="admin-stat-card">
              <span className="admin-stat-value">{data.total}</span>
              <span className="admin-stat-label">Total users</span>
            </article>

            <article className="admin-stat-card">
              <span className="admin-stat-value">{data.logged_in}</span>
              <span className="admin-stat-label">Logged in</span>
            </article>

            <article className="admin-stat-card">
              <span className="admin-stat-value">{data.never_logged_in}</span>
              <span className="admin-stat-label">Never logged in</span>
            </article>
          </section>

          <section className="admin-table-wrap">
            {data.users.length === 0 ? (
              <p className="admin-empty">No users have registered yet.</p>
            ) : (
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Logins</th>
                    <th>Last login</th>
                    <th>Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {data.users.map((user) => (
                    <tr key={user.id}>
                      <td data-label="Name">{user.name}</td>
                      <td data-label="Email">{user.email}</td>
                      <td data-label="Role">
                        {user.is_admin ? (
                          <span className="admin-badge admin">Admin</span>
                        ) : (
                          <span className="admin-badge">User</span>
                        )}
                      </td>
                      <td data-label="Status">
                        {user.last_login_at ? (
                          <span className="admin-badge online">Logged in</span>
                        ) : (
                          <span className="admin-badge never">Never</span>
                        )}
                      </td>
                      <td data-label="Logins">{user.login_count}</td>
                      <td data-label="Last login">
                        {formatDate(user.last_login_at)}
                      </td>
                      <td data-label="Joined">
                        {formatDate(user.created_at)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        </>
      )}
    </main>
  );
}

export default Admin;
