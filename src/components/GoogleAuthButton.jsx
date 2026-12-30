import React from 'react';

export default function GoogleAuthButton({ label, onClick, disabled }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="w-full inline-flex items-center justify-center gap-gutter-sm rounded bg-surface-elevated text-text-primary border border-border-subdued px-gutter-lg py-gutter-sm font-label text-label-md transition-colors duration-state-change ease-state-change hover:border-text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-text-primary disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M21.805 12.23c0-.68-.061-1.335-.174-1.964H12v3.714h5.499a4.702 4.702 0 0 1-2.039 3.085v2.565h3.302c1.932-1.779 3.043-4.398 3.043-7.4z"
          fill="#F2F2F5"
        />
        <path
          d="M12 22c2.755 0 5.066-.914 6.755-2.471l-3.302-2.565c-.914.613-2.084.975-3.453.975-2.656 0-4.904-1.794-5.708-4.205H2.88v2.648A9.997 9.997 0 0 0 12 22z"
          fill="#C9C9D2"
        />
        <path
          d="M6.292 13.734A6.01 6.01 0 0 1 5.977 12c0-.602.104-1.186.315-1.734V7.618H2.88A9.997 9.997 0 0 0 2 12c0 1.613.386 3.14 1.08 4.382l3.212-2.648z"
          fill="#C9C9D2"
        />
        <path
          d="M12 6.061c1.498 0 2.843.515 3.901 1.526l2.927-2.927C17.062 2.999 14.751 2 12 2A9.997 9.997 0 0 0 2.88 7.618l3.412 2.648C7.096 7.855 9.344 6.061 12 6.061z"
          fill="#F2F2F5"
        />
      </svg>
      <span>{label}</span>
    </button>
  );
}
