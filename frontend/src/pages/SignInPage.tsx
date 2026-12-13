import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { login } from "../services/auth";
import "../styles/SignInPage.css";

export default function SignInPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");
    setIsLoading(true);

    try {
      await login({
        email,
        password,
      });

      navigate("/studio", { replace: true });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to sign in. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="signin-page">
      <div className="signin-page__grain" aria-hidden="true" />

      <header className="signin-header">
        <Link to="/" className="signin-back">
          <ArrowLeft size={16} strokeWidth={1.5} />
          <span>Back to KEPT</span>
        </Link>

        <Link to="/" className="signin-logo">
          KEPT
        </Link>

        <div className="signin-header__right">
          <span>New here?</span>
          <Link to="/sign-up" className="signin-create-link">
            Create a KEPT
            <ArrowUpRight size={14} strokeWidth={1.5} />
          </Link>
        </div>
      </header>

      <section className="signin-content">
        <div className="signin-introduction">
          <span className="signin-eyebrow">
            Your private studio
          </span>

          <h1>
            Welcome
            <br />
            <em>back.</em>
          </h1>

          <p>
            The things you've kept are waiting for you.
          </p>
        </div>

        <form
          className="signin-form"
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="signin-field">
            <label htmlFor="email">Email address</label>

            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="signin-field">
            <div className="signin-field__label-row">
              <label htmlFor="password">Password</label>

              <button
                type="button"
                className="signin-forgot"
                onClick={() => {
                  // Password recovery will be implemented later.
                }}
              >
                Forgot password?
              </button>
            </div>

            <input
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Your password"
              required
            />
          </div>

          {error && (
            <p className="signin-error" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="signin-submit"
            disabled={isLoading}
          >
            <span>
              {isLoading ? "Opening your studio..." : "Sign in"}
            </span>

            {!isLoading && (
              <ArrowUpRight size={17} strokeWidth={1.5} />
            )}
          </button>
        </form>
      </section>

      <footer className="signin-footer">
        <span>KEPT</span>
        <span>Made for the things worth keeping.</span>
      </footer>
    </main>
  );
}