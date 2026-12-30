import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthBrandHeader from '../components/AuthBrandHeader.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { getAuthErrorMessage } from '../utils/authErrors.js';

export default function ForgotPasswordPage() {
  const { resetPassword } = useAuth();

  const [email, setEmail] = useState('');
  const [sentEmail, setSentEmail] = useState('');
  const [fieldError, setFieldError] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage('');
    setFieldError('');

    const trimmedEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFieldError('Enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      await resetPassword(trimmedEmail);
      setSentEmail(trimmedEmail);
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
          aria-labelledby="reset-heading"
          className="w-full min-w-0 rounded-xl bg-sidebar-bg text-text-primary border border-border-subdued p-gutter-lg sm:p-gutter-xl md:p-section flex flex-col gap-gutter-lg sm:gap-gutter-xl"
        >
          <AuthBrandHeader
            headingId="reset-heading"
            title="Reset your password."
            subtitle="Enter the email associated with your account and we will send a reset link."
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

          {sentEmail ? (
            <div
              role="status"
              className="rounded bg-surface-elevated border border-border-subdued p-gutter-lg flex flex-col gap-gutter-sm"
            >
              <div className="flex items-center gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-[18px] text-text-primary"
                  aria-hidden="true"
                >
                  mark_email_read
                </span>
                <h2 className="font-title text-title-sm text-text-primary">
                  Check your inbox
                </h2>
              </div>
              <p className="font-body text-body-sm text-text-secondary text-pretty break-words [overflow-wrap:anywhere]">
                We sent a password reset link to{' '}
                <span className="font-code text-code-md text-text-primary break-all">
                  {sentEmail}
                </span>
                .
              </p>
              <div className="pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => {
                    setSentEmail('');
                    setErrorMessage('');
                  }}
                  className="font-label text-label-sm text-text-secondary hover:text-text-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:underline"
                >
                  Use a different email
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="reset-email"
                  className="font-label text-label-md text-text-secondary"
                >
                  Email
                </label>
                <input
                  id="reset-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  aria-invalid={Boolean(fieldError)}
                  className="w-full rounded bg-surface-elevated text-text-primary placeholder:text-text-secondary border border-border-subdued px-gutter-lg py-gutter-sm font-body text-body-sm focus:outline-none focus:border-text-primary focus:ring-0 transition-colors duration-state-change ease-state-change"
                />
                {fieldError && (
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
                    <span>{fieldError}</span>
                  </span>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-gutter-sm rounded bg-text-primary text-primary-bg px-gutter-xl py-gutter-sm font-label text-label-md font-semibold transition-colors duration-state-change ease-state-change hover:bg-text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-text-primary active:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>
                  {isSubmitting ? 'Sending reset link...' : 'Send reset link'}
                </span>
              </button>
            </form>
          )}

          <footer className="flex items-center justify-center pt-gutter-md border-t border-border-subdued">
            <Link
              to="/login"
              className="inline-flex items-center gap-gutter-xs font-label text-label-md text-text-secondary hover:text-text-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:underline"
            >
              <span
                className="material-symbols-outlined text-[16px]"
                aria-hidden="true"
              >
                arrow_back
              </span>
              <span>Back to login</span>
            </Link>
          </footer>
        </section>
      </main>
    </div>
  );
}
