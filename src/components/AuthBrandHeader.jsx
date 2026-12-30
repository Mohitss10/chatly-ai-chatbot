import React from 'react';

export default function AuthBrandHeader({ headingId, title, subtitle }) {
  return (
    <header className="flex flex-col gap-gutter-lg">
      <div className="flex items-center justify-between gap-gutter-lg">
        <div className="flex items-center gap-gutter-sm">
          <div
            className="w-8 h-8 rounded bg-surface-elevated border border-border-subdued flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 7.5C5 6.11929 6.11929 5 7.5 5H16.5C17.8807 5 19 6.11929 19 7.5V13.5C19 14.8807 17.8807 16 16.5 16H11L7 19.5V16H7.5C6.11929 16 5 14.8807 5 13.5V7.5Z"
                stroke="#F2F2F5"
                strokeWidth="1.75"
                strokeLinejoin="round"
              />
              <circle cx="9.5" cy="10.5" r="1" fill="#F2F2F5" />
              <circle cx="12" cy="10.5" r="1" fill="#C9C9D2" />
              <circle cx="14.5" cy="10.5" r="1" fill="#F2F2F5" />
            </svg>
          </div>
          <span className="font-title text-title-sm text-text-primary">
            Chatly
          </span>
        </div>

        {/* Subtle Abstract Conversational Motif */}
        <div className="flex items-center gap-gutter-xs" aria-hidden="true">
          <svg
            width="44"
            height="18"
            viewBox="0 0 44 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="1"
              y="5"
              width="16"
              height="8"
              rx="4"
              stroke="#63636E"
              strokeWidth="1.25"
            />
            <circle cx="6" cy="9" r="1" fill="#C9C9D2" />
            <circle cx="9" cy="9" r="1" fill="#C9C9D2" />
            <circle cx="12" cy="9" r="1" fill="#C9C9D2" />
            <line
              x1="19"
              y1="9"
              x2="25"
              y2="9"
              stroke="#63636E"
              strokeWidth="1.25"
              strokeDasharray="2 2"
            />
            <rect
              x="27"
              y="3"
              width="16"
              height="12"
              rx="4"
              fill="#3E3E45"
              stroke="#63636E"
              strokeWidth="1.25"
            />
            <circle cx="32" cy="9" r="1.25" fill="#F2F2F5" />
            <circle cx="38" cy="9" r="1.25" fill="#C9C9D2" />
          </svg>
        </div>
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <h1
          id={headingId}
          className="font-headline font-semibold text-[clamp(1.25rem,4vw,1.375rem)] leading-[1.35] tracking-[-0.015em] text-text-primary text-balance"
        >
          {title}
        </h1>
        <p className="font-body text-body-sm text-text-muted text-pretty">
          {subtitle}
        </p>
      </div>
    </header>
  );
}
