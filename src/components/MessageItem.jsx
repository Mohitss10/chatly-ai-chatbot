import React, { useState } from 'react';
import ChatlyLogo from './ChatlyLogo.jsx';

function renderInlineCode(text) {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, index) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={index}
          className="font-code text-code-md bg-sidebar-bg border border-border-subdued/40 px-1.5 py-0.5 rounded-sm text-text-primary break-words [overflow-wrap:anywhere]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

export default function MessageItem({ message, onRegenerate }) {
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [feedback, setFeedback] = useState(null);

  if (message.role === 'user') {
    return (
      <div className="flex justify-end message-enter">
        <article className="bg-surface-elevated border border-border-subdued/40 rounded-lg px-gutter-md py-gutter-sm sm:px-gutter-lg sm:py-gutter-md max-w-[90%] sm:max-w-[85%] md:max-w-[82%] min-w-0">
          <p className="font-body text-body-md text-text-primary whitespace-pre-wrap break-words [overflow-wrap:anywhere] text-pretty">
            {message.content}
          </p>
        </article>
      </div>
    );
  }

  if (message.isError) {
    return (
      <article className="flex flex-col gap-gutter-sm message-enter">
        <div className="flex items-center gap-gutter-sm">
          <div className="w-6 h-6 rounded-sm bg-sidebar-bg border border-border-subdued/50 flex items-center justify-center shrink-0">
            <ChatlyLogo size={14} compact />
          </div>
          <span className="font-title text-title-sm text-text-primary">
            Chatly AI
          </span>
          {message.timestamp && (
            <span className="font-label text-label-sm text-text-muted ml-gutter-xs">
              {message.timestamp}
            </span>
          )}
        </div>
        <div className="pl-0 sm:pl-8">
          <div
            role="alert"
            className="bg-surface-elevated border border-border-subdued rounded-md p-gutter-md sm:p-gutter-lg w-full max-w-md flex flex-col gap-gutter-md"
          >
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-sm text-text-primary">
                Unable to generate response
              </h3>
              <p className="font-body text-body-sm text-text-secondary break-words">
                {message.content}
              </p>
            </div>
            {onRegenerate && (
              <div className="flex items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => onRegenerate(message.id)}
                  className="px-gutter-md py-gutter-xs rounded-sm bg-text-primary text-primary-bg font-label text-label-sm font-semibold hover:bg-text-secondary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-subdued"
                >
                  Retry
                </button>
              </div>
            )}
          </div>
        </div>
      </article>
    );
  }

  function handleCopyCode() {
    if (!message.codeBlock?.code) return;
    navigator.clipboard?.writeText(message.codeBlock.code).catch(() => {});
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1500);
  }

  function handleCopyMessage() {
    const lines = [message.content];
    if (message.heading) lines.push(message.heading);
    if (message.bullets?.length) {
      message.bullets.forEach((b) => lines.push(`- ${b.label} ${b.text}`));
    }
    if (message.codeBlock?.code) lines.push(message.codeBlock.code);
    navigator.clipboard?.writeText(lines.join('\n\n')).catch(() => {});
    setCopiedMessage(true);
    setTimeout(() => setCopiedMessage(false), 1500);
  }

  return (
    <article className="flex flex-col gap-gutter-md sm:gap-gutter-lg message-enter min-w-0 w-full">
      {/* Assistant Header */}
      <div className="flex items-center flex-wrap gap-gutter-sm">
        <div className="w-6 h-6 rounded-sm bg-sidebar-bg border border-border-subdued/50 flex items-center justify-center shrink-0">
          <ChatlyLogo size={14} compact />
        </div>
        <span className="font-title text-title-sm text-text-primary">
          Chatly AI
        </span>
        {message.timestamp && (
          <span className="font-label text-label-sm text-text-muted ml-gutter-xs">
            {message.timestamp}
          </span>
        )}
      </div>

      {/* Document-style Body */}
      <div className="flex flex-col gap-gutter-md pl-0 sm:pl-8 min-w-0 w-full">
        <p className="font-body text-body-md text-text-secondary max-w-prose text-pretty whitespace-pre-wrap break-words [overflow-wrap:anywhere]">
          {renderInlineCode(message.content)}
        </p>

        {message.heading && (
          <h2 className="font-title text-title-sm text-text-primary mt-gutter-xs">
            {message.heading}
          </h2>
        )}

        {message.bullets?.length > 0 && (
          <ul className="flex flex-col gap-gutter-xs list-disc pl-gutter-lg text-text-secondary font-body text-body-md max-w-prose">
            {message.bullets.map((item, idx) => (
              <li key={idx}>
                <strong className="text-text-primary font-semibold">
                  {item.label}
                </strong>{' '}
                {item.text}
              </li>
            ))}
          </ul>
        )}

        {message.codeBlock && (
          <div className="w-full min-w-0 rounded-md bg-sidebar-bg border border-border-subdued/50 overflow-hidden my-gutter-xs">
            <div className="flex items-center justify-between px-gutter-md py-gutter-sm bg-surface-elevated/70 border-b border-border-subdued/40">
              <span className="font-code text-code-sm text-text-secondary">
                {message.codeBlock.language}
              </span>
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-gutter-xs text-text-secondary hover:text-text-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-subdued rounded-sm px-1"
              >
                <span
                  className="material-symbols-outlined text-[15px]"
                  aria-hidden="true"
                >
                  {copiedCode ? 'check' : 'content_copy'}
                </span>
                <span className="font-label text-label-sm">
                  {copiedCode ? 'Copied' : 'Copy'}
                </span>
              </button>
            </div>
            <pre className="p-gutter-lg overflow-x-auto font-code text-code-md text-text-primary leading-relaxed">
              <code>{message.codeBlock.code}</code>
            </pre>
          </div>
        )}

        {/* Action Bar */}
        <div className="flex items-center gap-gutter-xs pt-gutter-xs">
          <button
            type="button"
            onClick={handleCopyMessage}
            aria-label="Copy response"
            title={copiedMessage ? 'Copied' : 'Copy response'}
            className="inline-flex items-center justify-center w-8 h-8 rounded-sm text-text-secondary hover:bg-surface-elevated hover:text-text-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-subdued"
          >
            <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
              {copiedMessage ? 'check' : 'content_copy'}
            </span>
          </button>

          {onRegenerate && (
            <button
              type="button"
              onClick={() => onRegenerate(message.id)}
              aria-label="Regenerate response"
              title="Regenerate response"
              className="inline-flex items-center justify-center w-8 h-8 rounded-sm text-text-secondary hover:bg-surface-elevated hover:text-text-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-subdued"
            >
              <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                refresh
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setFeedback(feedback === 'up' ? null : 'up')}
            aria-label="Thumbs up"
            aria-pressed={feedback === 'up'}
            className={`inline-flex items-center justify-center w-8 h-8 rounded-sm transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-subdued ${
              feedback === 'up'
                ? 'bg-surface-elevated text-text-primary'
                : 'text-text-secondary hover:bg-surface-elevated hover:text-text-primary'
            }`}
          >
            <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
              thumb_up
            </span>
          </button>

          <button
            type="button"
            onClick={() => setFeedback(feedback === 'down' ? null : 'down')}
            aria-label="Thumbs down"
            aria-pressed={feedback === 'down'}
            className={`inline-flex items-center justify-center w-8 h-8 rounded-sm transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-subdued ${
              feedback === 'down'
                ? 'bg-surface-elevated text-text-primary'
                : 'text-text-secondary hover:bg-surface-elevated hover:text-text-primary'
            }`}
          >
            <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
              thumb_down
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}
