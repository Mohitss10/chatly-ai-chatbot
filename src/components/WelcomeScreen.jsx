import React from 'react';
import { SUGGESTION_CARDS } from '../data/chatData.js';
import ChatlyLogo from './ChatlyLogo.jsx';

export default function WelcomeScreen({ onSelectSuggestion }) {
  return (
    <div className="w-full max-w-[760px] mx-auto flex flex-col items-center text-center gap-gutter-lg sm:gap-gutter-xl my-auto py-gutter-sm">
      <div className="flex flex-col items-center gap-gutter-xs md:gap-gutter-sm">
        <div className="w-10 h-10 md:w-11 md:h-11 rounded-md bg-sidebar-bg border border-border-subdued/50 flex items-center justify-center mb-gutter-xs">
          <ChatlyLogo size={22} />
        </div>
        <h1 className="font-display font-semibold text-[clamp(1.625rem,5vw,2.25rem)] leading-[1.2] tracking-[-0.02em] text-text-primary text-balance">
          How can I help you today?
        </h1>
        <p className="font-body text-body-md md:text-body-lg text-text-muted text-pretty">
          Ask anything. Let&apos;s figure it out together.
        </p>
      </div>

      {/* Four Suggestion Cards */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-gutter-sm md:gap-gutter-md text-left items-stretch">
        {SUGGESTION_CARDS.map((card) => (
          <button
            key={card.id}
            type="button"
            onClick={() => onSelectSuggestion(card.prompt)}
            className="h-full min-w-0 bg-surface-elevated border border-border-subdued/60 rounded-md p-gutter-md sm:p-gutter-lg cursor-pointer transition-colors duration-state-change ease-state-change hover:border-text-secondary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-subdued flex flex-col gap-gutter-xs text-left"
          >
            <div className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-[18px] md:text-[20px] text-text-secondary"
                aria-hidden="true"
              >
                {card.icon}
              </span>
              <h2 className="font-title text-title-sm text-text-primary">
                {card.title}
              </h2>
            </div>
            <p className="font-body text-body-sm text-text-secondary">
              {card.description}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
