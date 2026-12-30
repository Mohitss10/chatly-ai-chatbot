import React from 'react';

export default function ChatlyLogo({ size = 24, compact = false }) {
  if (compact) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="3"
          width="20"
          height="15"
          rx="5"
          stroke="#F2F2F5"
          strokeWidth="2"
        />
        <circle cx="12" cy="10.5" r="1.5" fill="#F2F2F5" />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="2"
        y="3"
        width="20"
        height="15"
        rx="5"
        stroke="#F2F2F5"
        strokeWidth="1.75"
      />
      <path
        d="M7 18L5 21.5L10.5 18"
        stroke="#F2F2F5"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="8.5" cy="10.5" r="1.25" fill="#C9C9D2" />
      <circle cx="12" cy="10.5" r="1.25" fill="#F2F2F5" />
      <circle cx="15.5" cy="10.5" r="1.25" fill="#C9C9D2" />
    </svg>
  );
}
