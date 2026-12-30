import React, { useEffect, useRef } from 'react';
import MessageItem from './MessageItem.jsx';
import TypingIndicator from './TypingIndicator.jsx';

export default function MessageList({
  messages,
  isGenerating,
  onRegenerate,
}) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isGenerating]);

  return (
    <div className="w-full max-w-[760px] mx-auto flex flex-col gap-section pb-gutter-sm">
      {messages.map((message) => (
        <MessageItem
          key={message.id}
          message={message}
          onRegenerate={
            message.role === 'assistant' && !isGenerating ? onRegenerate : null
          }
        />
      ))}

      {isGenerating && <TypingIndicator />}

      <div ref={bottomRef} aria-hidden="true" />
    </div>
  );
}
