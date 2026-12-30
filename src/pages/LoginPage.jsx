import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthBrandHeader from '../components/AuthBrandHeader.jsx';
import GoogleAuthButton from '../components/GoogleAuthButton.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { getAuthErrorMessage } from '../utils/authErrors.js';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, loginWithGoogle } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  function validate() {
    const errors = {};
    const trimmedEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = 'Enter a valid email address.';
    }
    if (password.length < 6) {
      errors.password = 'Enter your password (at least 6 characters).';
    }
    return errors;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage('');

    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      await login(email.trim(), password);
      navigate('/', { replace: true });
    } catch (error) {
      setErrorMessage(getAuthErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleGoogleLogin() {
    setErrorMessage('');
    setIsSubmitting(true);
    try {
      await loginWithGoogle();
      navigate('/', { replace: true });
    } catch (error) {
      setErrorMessage(getAuthErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen min-h-[100dvh] flex flex-col items-center justify-center bg-primary-bg text-text-primary px-gutter-md sm:px-gutter-lg pt-[max(24px,env(safe-area-inset-top))] pb-[max(24px,env(safe-area-inset-bottom))]">
      <main className="w-full max-w-md min-w-0">
        <section
          aria-labelledby="login-heading"
          className="w-full min-w-0 rounded-xl bg-sidebar-bg text-text-primary border border-border-subdued p-gutter-lg sm:p-gutter-xl md:p-section flex flex-col gap-gutter-lg sm:gap-gutter-xl"
        >
          <AuthBrandHeader
            headingId="login-heading"
            title="Welcome back."
            subtitle="Sign in to continue your conversations."
          />

          {errorMessage && (
            <div
              role="alert"
              className="rounded bg-surface-elevated border border-text-secondary px-gutter-lg py-gutter-md flex items-start gap-gutter-sm"
            >
              <span
                className="material-symbols-outlined text-[18px] text-text-primary shrink-0 mt-0.5"
                aria-hidden="true"
              >
                error_outline
              </span>
              <p className="font-label text-label-md text-text-primary text-pretty">
                {errorMessage}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-lg">
            {/* Email Input */}
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="login-email"
                className="font-label text-label-md text-text-secondary"
              >
                Email
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                aria-invalid={Boolean(fieldErrors.email)}
                className="w-full rounded bg-surface-elevated text-text-primary placeholder:text-text-secondary border border-border-subdued px-gutter-lg py-gutter-sm font-body text-body-sm focus:outline-none focus:border-text-primary focus:ring-0 transition-colors duration-state-change ease-state-change"
              />
              {fieldErrors.email && (
                <span
                  role="alert"
                  className="font-label text-label-sm text-text-secondary flex items-center gap-gutter-xs"
                >
                  <span
                    className="material-symbols-outlined text-[14px]"
                    aria-hidden="true"
                  >
                    info
                  </span>
                  <span>{fieldErrors.email}</span>
                </span>
              )}
            </div>

            {/* Password Input */}
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <label
                  htmlFor="login-password"
                  className="font-label text-label-md text-text-secondary"
                >
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="font-label text-label-sm text-text-secondary hover:text-text-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative flex items-center">
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  aria-invalid={Boolean(fieldErrors.password)}
                  className="w-full rounded bg-surface-elevated text-text-primary placeholder:text-text-secondary border border-border-subdued pl-gutter-lg pr-11 py-gutter-sm font-body text-body-sm focus:outline-none focus:border-text-primary focus:ring-0 transition-colors duration-state-change ease-state-change"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  className="absolute right-2 inline-flex items-center justify-center w-8 h-8 rounded-sm text-text-secondary hover:text-text-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-text-primary"
                >
                  <span
                    className="material-symbols-outlined text-[18px]"
                    aria-hidden="true"
                  >
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
              {fieldErrors.password && (
                <span
                  role="alert"
                  className="font-label text-label-sm text-text-secondary flex items-center gap-gutter-xs"
                >
                  <span
                    className="material-symbols-outlined text-[14px]"
                    aria-hidden="true"
                  >
                    info
                  </span>
                  <span>{fieldErrors.password}</span>
                </span>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-gutter-sm rounded bg-text-primary text-primary-bg px-gutter-xl py-gutter-sm font-label text-label-md font-semibold transition-colors duration-state-change ease-state-change hover:bg-text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-text-primary active:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed mt-gutter-xs"
            >
              <span>{isSubmitting ? 'Signing in...' : 'Sign In'}</span>
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-gutter-lg" role="separator" aria-label="or">
            <div className="h-px flex-1 bg-border-subdued" />
            <span className="font-code text-code-sm text-text-muted">OR</span>
            <div className="h-px flex-1 bg-border-subdued" />
          </div>

          <GoogleAuthButton
            label="Continue with Google"
            onClick={handleGoogleLogin}
            disabled={isSubmitting}
          />

          <footer className="flex flex-wrap items-center justify-center gap-gutter-xs pt-gutter-md border-t border-border-subdued text-center">
            <span className="font-body text-body-sm text-text-muted">
              New to Chatly?
            </span>
            <Link
              to="/register"
              className="font-label text-label-md text-text-primary hover:text-text-secondary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:underline"
            >
              Create an account
            </Link>
          </footer>
        </section>
      </main>
    </div>
  );
}
