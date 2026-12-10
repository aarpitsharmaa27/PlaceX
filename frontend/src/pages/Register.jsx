
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";
import ZorvaLogo from "../ZorvaLogo";

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000"
).replace(/\/+$/, "");

export default function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setIsError(false);

    if (password !== confirmPassword) {
      setIsError(true);
      setMessage("Passwords do not match.");
      return;
    }

    if (password.length < 8) {
      setIsError(true);
      setMessage("Password must be at least 8 characters long.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          typeof data.detail === "string"
            ? data.detail
            : "Registration failed. Please try again."
        );
      }

      if (!data.access_token || !data.user) {
        throw new Error("The server returned an unexpected response.");
      }

      sessionStorage.setItem("zorva_access_token", data.access_token);
      sessionStorage.setItem("zorva_user", JSON.stringify(data.user));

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
            START YOUR PLACEMENT JOURNEY
          </span>
          <h1>Create your account</h1>
          <p>Join ZORVA and prepare for your next opportunity.</p>
        </div>

        <form onSubmit={handleSubmit} className="placex-auth-form">
          <div className="placex-form-group">
            <label htmlFor="register-name">Full name</label>
            <input
              id="register-name"
              type="text"
              placeholder="Your full name"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                setMessage("");
              }}
              autoComplete="name"
              minLength={2}
              maxLength={100}
              required
              disabled={isLoading}
            />
          </div>

          <div className="placex-form-group">
            <label htmlFor="register-email">Email address</label>
            <input
              id="register-email"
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
            <label htmlFor="register-password">Password</label>
            <div className="placex-password-input">
              <input
                id="register-password"
                type={showPassword ? "text" : "password"}
                placeholder="At least 8 characters"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setMessage("");
                }}
                autoComplete="new-password"
                minLength={8}
                maxLength={128}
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

          <div className="placex-form-group">
            <label htmlFor="register-confirm-password">
              Confirm password
            </label>
            <input
              id="register-confirm-password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password again"
              value={confirmPassword}
              onChange={(event) => {
                setConfirmPassword(event.target.value);
                setMessage("");
              }}
              autoComplete="new-password"
              required
              disabled={isLoading}
            />
          </div>

          <button
            type="submit"
            className="placex-auth-submit"
            disabled={isLoading}
          >
            {isLoading ? "Creating account..." : "Create Account"}
            {!isLoading && <span aria-hidden="true"> →</span>}
          </button>

          {message && (
            <p
              className="placex-auth-message"
              role="alert"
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
          Already have an account?{" "}
          <Link to="/login">Sign in</Link>
        </p>

        <Link to="/" className="placex-back-home">
          ← Back to Home
        </Link>
      </section>
    </main>
  );
}
