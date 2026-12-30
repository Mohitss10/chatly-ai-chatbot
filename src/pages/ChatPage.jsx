import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header.jsx';
import MessageComposer from '../components/MessageComposer.jsx';
import MessageList from '../components/MessageList.jsx';
import Sidebar from '../components/Sidebar.jsx';
import WelcomeScreen from '../components/WelcomeScreen.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { INITIAL_CONVERSATIONS } from '../data/chatData.js';

const WEBHOOK_URL = import.meta.env.VITE_N8N_WEBHOOK_URL;

function formatTime(date = new Date()) {
  return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

function makeConversationTitle(text) {
  const clean = text.trim().replace(/\s+/g, ' ');
  return clean.length > 34 ? `${clean.slice(0, 34)}...` : clean;
}

export default function ChatPage() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const [conversations, setConversations] = useState(INITIAL_CONVERSATIONS);
  const [activeConversationId, setActiveConversationId] = useState(null);
  const [selectedModel, setSelectedModel] = useState('Gemini');
  const [inputValue, setInputValue] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDesktopSidebarOpen, setIsDesktopSidebarOpen] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const inputRef = useRef(null);
  const isSubmittingRef = useRef(false);

  const activeConversation = conversations.find(
    (item) => item.id === activeConversationId
  );
  const messages = activeConversation?.messages || [];

  async function handleLogout() {
    try {
      await logout();
      navigate('/login', { replace: true });
    } catch {
      // Keep user on current view if sign out fails unexpectedly.
    }
  }

  function handleNewChat() {
    if (isSubmittingRef.current) return;
    setActiveConversationId(null);
    setInputValue('');
    setTimeout(() => inputRef.current?.focus(), 0);
  }

  function handleSelectConversation(id) {
    if (isSubmittingRef.current) return;
    setActiveConversationId(id);
  }

  function handleDeleteConversation(id) {
    if (isSubmittingRef.current && activeConversationId === id) return;
    setConversations((prev) => prev.filter((item) => item.id !== id));
    if (activeConversationId === id) {
      setActiveConversationId(null);
    }
  }

  function handleSelectSuggestion(prompt) {
    setInputValue(prompt);
    inputRef.current?.focus();
  }

  function appendMessage(conversationId, message) {
    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === conversationId
          ? { ...conv, messages: [...conv.messages, message] }
          : conv
      )
    );
  }

  async function requestWebhookReply(conversationId, userText) {
    if (isSubmittingRef.current) return;

    isSubmittingRef.current = true;
    setIsGenerating(true);

    try {
      if (!WEBHOOK_URL) {
        throw new Error(
          'Missing VITE_N8N_WEBHOOK_URL environment variable. Restart the dev server after updating .env.'
        );
      }

      if (!currentUser?.uid) {
        throw new Error('Authentication session expired. Please sign in again.');
      }

      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userText,
          session_id: currentUser.uid,
        }),
      });

      if (!response.ok) {
        throw new Error(
          `Request failed with status ${response.status} ${response.statusText || ''}`.trim()
        );
      }

      let data;
      try {
        data = await response.json();
      } catch {
        throw new Error('Received an invalid JSON response from the webhook.');
      }

      if (!data || typeof data.reply !== 'string' || !data.reply.trim()) {
        throw new Error(
          'The webhook response did not include a valid "reply" field.'
        );
      }

      appendMessage(conversationId, {
        id: `m-${Date.now()}-ai`,
        role: 'assistant',
        content: data.reply,
        timestamp: formatTime(),
      });
    } catch (error) {
      const errorMessage =
        error instanceof Error && error.message
          ? error.message
          : 'A network error occurred while contacting the webhook.';

      appendMessage(conversationId, {
        id: `m-${Date.now()}-error`,
        role: 'assistant',
        isError: true,
        content: errorMessage,
        timestamp: formatTime(),
      });
    } finally {
      isSubmittingRef.current = false;
      setIsGenerating(false);
    }
  }

  function handleSend() {
    const trimmed = inputValue.trim();
    if (!trimmed || isGenerating || isSubmittingRef.current) return;

    const userMessage = {
      id: `m-${Date.now()}-user`,
      role: 'user',
      content: trimmed,
      timestamp: formatTime(),
    };

    let targetConversationId = activeConversationId;

    if (!targetConversationId) {
      targetConversationId = `conv-${Date.now()}`;
      const newConversation = {
        id: targetConversationId,
        title: makeConversationTitle(trimmed),
        messages: [userMessage],
      };
      setConversations((prev) => [newConversation, ...prev]);
      setActiveConversationId(targetConversationId);
    } else {
      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === targetConversationId
            ? {
                ...conv,
                title:
                  conv.messages.length === 0
                    ? makeConversationTitle(trimmed)
                    : conv.title,
                messages: [...conv.messages, userMessage],
              }
            : conv
        )
      );
    }

    setInputValue('');
    requestWebhookReply(targetConversationId, trimmed);
  }

  function handleRegenerate(assistantMessageId) {
    if (!activeConversationId || isGenerating || isSubmittingRef.current) return;

    const currentConv = conversations.find(
      (item) => item.id === activeConversationId
    );
    if (!currentConv) return;

    const targetIndex = currentConv.messages.findIndex(
      (m) => m.id === assistantMessageId
    );
    if (targetIndex < 0) return;

    const precedingUserMessage = [...currentConv.messages.slice(0, targetIndex)]
      .reverse()
      .find((m) => m.role === 'user');
    if (!precedingUserMessage) return;

    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === activeConversationId
          ? {
              ...conv,
              messages: conv.messages.filter((m) => m.id !== assistantMessageId),
            }
          : conv
      )
    );

    requestWebhookReply(activeConversationId, precedingUserMessage.content);
  }

  return (
    <div className="h-screen h-[100dvh] w-full flex bg-primary-bg text-text-primary overflow-hidden">
      <Sidebar
        conversations={conversations}
        activeConversationId={activeConversationId}
        isDesktopOpen={isDesktopSidebarOpen}
        isMobileOpen={isMobileSidebarOpen}
        currentUser={currentUser}
        onLogout={handleLogout}
        onSelectConversation={handleSelectConversation}
        onDeleteConversation={handleDeleteConversation}
        onNewChat={handleNewChat}
        onCloseDesktop={() => setIsDesktopSidebarOpen(false)}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      <div className="flex-1 min-w-0 h-screen h-[100dvh] flex flex-col bg-primary-bg">
        <Header
          selectedModel={selectedModel}
          onSelectModel={setSelectedModel}
          isDesktopSidebarOpen={isDesktopSidebarOpen}
          onOpenDesktopSidebar={() => setIsDesktopSidebarOpen(true)}
          onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
          onNewChat={handleNewChat}
        />

        <main className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden px-gutter-md sm:px-gutter-lg md:px-gutter-xl py-gutter-lg md:py-gutter-xl flex flex-col">
          {messages.length === 0 && !isGenerating ? (
            <WelcomeScreen onSelectSuggestion={handleSelectSuggestion} />
          ) : (
            <MessageList
              messages={messages}
              isGenerating={isGenerating}
              onRegenerate={handleRegenerate}
            />
          )}
        </main>

        <MessageComposer
          value={inputValue}
          onChange={setInputValue}
          onSend={handleSend}
          isGenerating={isGenerating}
          inputRef={inputRef}
        />
      </div>
    </div>
  );
}
