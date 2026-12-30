import React from 'react';
import ChatlyLogo from './ChatlyLogo.jsx';

export default function TypingIndicator() {
  return (
    <div className="flex flex-col gap-gutter-sm message-enter">
      <div className="flex items-center gap-gutter-sm">
        <div className="w-6 h-6 rounded-sm bg-sidebar-bg border border-border-subdued/50 flex items-center justify-center shrink-0">
          <ChatlyLogo size={14} compact />
        </div>
        <span className="font-title text-title-sm text-text-primary">
          Chatly AI
        </span>
      </div>
      <div
        className="pl-0 sm:pl-8 flex items-center gap-gutter-sm py-gutter-xs"
        aria-live="polite"
        aria-label="Generating response"
      >
        <span className="w-2 h-2 rounded-full bg-text-secondary dot-1" />
        <span className="w-2 h-2 rounded-full bg-text-secondary dot-2" />
        <span className="w-2 h-2 rounded-full bg-text-secondary dot-3" />
        <span className="font-label text-label-sm text-text-muted ml-gutter-xs">
          Generating response...
        </span>
      </div>
    </div>
  );
}
