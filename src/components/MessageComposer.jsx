import React, { useEffect, useRef } from 'react';

export default function MessageComposer({
  value,
  onChange,
  onSend,
  isGenerating,
  inputRef,
}) {
  const localRef = useRef(null);
  const textareaRef = inputRef || localRef;

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [value, textareaRef]);

  const canSend = value.trim().length > 0 && !isGenerating;

  function handleKeyDown(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      if (canSend) {
        onSend();
      }
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (canSend) {
      onSend();
    }
  }

  return (
    <footer className="shrink-0 px-gutter-md sm:px-gutter-lg md:px-gutter-xl pb-[max(12px,env(safe-area-inset-bottom))] sm:pb-gutter-lg md:pb-gutter-xl pt-gutter-sm bg-primary-bg">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-[760px] mx-auto flex flex-col gap-gutter-sm min-w-0"
      >
        <div className="bg-sidebar-bg border border-border-subdued rounded-xl px-gutter-md md:px-gutter-lg py-gutter-sm md:py-gutter-md flex flex-col gap-gutter-xs md:gap-gutter-sm focus-within:border-text-secondary transition-colors duration-state-change">
          <textarea
            ref={textareaRef}
            rows={1}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Message Chatly AI..."
            aria-label="Message Chatly AI"
            className="w-full bg-transparent border-0 p-0 resize-none font-body text-body-md text-text-primary placeholder:text-text-muted focus:ring-0 focus:outline-none max-h-40"
          />

          <div className="flex items-center justify-between pt-gutter-xs">
            <div className="flex items-center gap-gutter-xs">
              <button
                type="button"
                aria-label="Attach file"
                className="inline-flex items-center justify-center w-9 h-9 md:w-8 md:h-8 rounded-sm text-text-secondary hover:bg-surface-elevated hover:text-text-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-subdued"
              >
                <span
                  className="material-symbols-outlined text-[20px] md:text-[18px]"
                  aria-hidden="true"
                >
                  attach_file
                </span>
              </button>
            </div>

            <div className="flex items-center gap-gutter-md">
              <span className="hidden sm:inline font-code text-code-sm text-text-muted">
                Enter to send · Shift + Enter for new line
              </span>
              <button
                type="submit"
                disabled={!canSend}
                aria-label="Send message"
                className={`inline-flex items-center justify-center w-9 h-9 md:w-8 md:h-8 rounded-full transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-subdued ${
                  canSend
                    ? 'bg-text-primary text-primary-bg hover:bg-text-secondary cursor-pointer'
                    : 'bg-surface-elevated text-text-secondary opacity-50 cursor-not-allowed'
                }`}
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  arrow_upward
                </span>
              </button>
            </div>
          </div>
        </div>
      </form>
    </footer>
  );
}
