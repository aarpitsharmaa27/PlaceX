
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";
import ZorvaLogo from "../ZorvaLogo";

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000"
).replace(/\/+$/, "");

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    setMessage("");
    setIsError(false);
    setIsLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          typeof data.detail === "string"
            ? data.detail
            : "Login failed. Please check your details and try again."
        );
      }

      if (!data.access_token || !data.user) {
        throw new Error("The server returned an unexpected response.");
      }

      // Temporary development session. We'll improve session security next.
      sessionStorage.setItem("zorva_access_token", data.access_token);
      sessionStorage.setItem("zorva_user", JSON.stringify(data.user));

      setMessage("Login successful! Redirecting...");
      setIsError(false);

      navigate("/", {
        replace: true,
        state: { user: data.user },
      });
    } catch (error) {
      setIsError(true);

      if (error instanceof TypeError) {
        setMessage(
          "Cannot connect to ZORVA server. Please check that the backend is running."
        );
      } else {
        setMessage(error.message || "Something went wrong. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="placex-auth-page">
      <section className="placex-auth-card">
        <Link to="/" className="placex-auth-logo" aria-label="ZORVA home">
          <ZorvaLogo tagline={false} />
        </Link>

        <div className="placex-auth-heading">
          <span className="placex-auth-eyebrow">
            YOUR PLACEMENT JOURNEY
          </span>

          <h1>Welcome back!</h1>

          <p>Sign in to continue your ZORVA journey.</p>
        </div>

        <form onSubmit={handleSubmit} className="placex-auth-form">
          <div className="placex-form-group">
            <label htmlFor="login-email">Email address</label>

            <input
              id="login-email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setMessage("");
              }}
              autoComplete="email"
              required
              disabled={isLoading}
            />
          </div>

          <div className="placex-form-group">
            <div className="placex-password-label">
              <label htmlFor="login-password">Password</label>
            </div>

            <div className="placex-password-input">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setMessage("");
                }}
                autoComplete="current-password"
                required
                disabled={isLoading}
              />

              <button
                type="button"
                className="placex-show-password"
                onClick={() => setShowPassword((previous) => !previous)}
                disabled={isLoading}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="placex-auth-submit"
            disabled={isLoading}
          >
            {isLoading ? "Signing in..." : "Sign In"}
            {!isLoading && <span aria-hidden="true"> →</span>}
          </button>

          {message && (
            <p
              className="placex-auth-message"
              role="status"
              style={isError ? { color: "#c62828" } : undefined}
            >
              {message}
            </p>
          )}
        </form>

        <div className="placex-auth-divider">
          <span>YOUR NEXT OPPORTUNITY STARTS HERE</span>
        </div>

        <p className="placex-auth-footer">
          New to ZORVA?{" "}
          <Link to="/register">Create an account</Link>
        </p>

        <Link to="/" className="placex-back-home">
          ← Back to Home
        </Link>
      </section>
    </main>
  );
}
