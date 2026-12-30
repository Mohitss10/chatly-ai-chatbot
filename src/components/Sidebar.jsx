import React from 'react';
import ChatlyLogo from './ChatlyLogo.jsx';

function getInitials(user) {
  const source = user?.displayName || user?.email || 'U';
  const parts = source.trim().split(/[\s@._-]+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}

function SidebarContent({
  conversations,
  activeConversationId,
  currentUser,
  onLogout,
  onSelectConversation,
  onDeleteConversation,
  onNewChat,
  onClose,
  isMobile = false,
}) {
  return (
    <>
      <div className={`p-gutter-lg flex flex-col gap-gutter-lg min-h-0 flex-1 overflow-y-auto ${isMobile ? 'pt-[max(16px,env(safe-area-inset-top))]' : ''}`}>
        {/* Top Brand + Collapse/Close */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onNewChat}
            className="flex items-center gap-gutter-sm text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-subdued rounded-sm"
          >
            <ChatlyLogo size={isMobile ? 22 : 24} />
            <span className="font-title text-title-sm text-text-primary">
              Chatly AI
            </span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label={isMobile ? 'Close navigation menu' : 'Collapse sidebar'}
            className={`inline-flex items-center justify-center rounded-sm text-text-secondary transition-colors duration-state-change ease-state-change hover:bg-surface-elevated hover:text-text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-subdued ${
              isMobile ? 'w-9 h-9' : 'w-8 h-8'
            }`}
          >
            <span
              className={`material-symbols-outlined ${
                isMobile ? 'text-[20px]' : 'text-[18px]'
              }`}
              aria-hidden="true"
            >
              {isMobile ? 'close' : 'left_panel_close'}
            </span>
          </button>
        </div>

        {/* New Chat Button */}
        <button
          type="button"
          onClick={() => {
            onNewChat();
            if (isMobile) onClose();
          }}
          className="w-full inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-surface-elevated text-text-primary border border-border-subdued/40 font-label text-label-md transition-colors duration-state-change ease-state-change hover:border-border-subdued focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-subdued"
        >
          <span
            className="material-symbols-outlined text-[18px] text-text-secondary"
            aria-hidden="true"
          >
            add
          </span>
          <span>New Chat</span>
        </button>

        {/* Recent Conversations */}
        <nav aria-label="Recent Conversations" className="flex flex-col gap-gutter-xs">
          <div className="px-gutter-sm py-gutter-xs">
            <span className="font-label text-label-sm text-text-muted">
              Recent Conversations
            </span>
          </div>

          {conversations.length === 0 ? (
            <p className="px-gutter-sm py-gutter-sm font-body text-body-sm text-text-muted">
              No recent conversations yet.
            </p>
          ) : (
            <ul className="flex flex-col gap-gutter-xs">
              {conversations.map((conversation) => {
                const isActive = conversation.id === activeConversationId;
                return (
                  <li key={conversation.id} className="group relative">
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => {
                        onSelectConversation(conversation.id);
                        if (isMobile) onClose();
                      }}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault();
                          onSelectConversation(conversation.id);
                          if (isMobile) onClose();
                        }
                      }}
                      className={`flex items-center justify-between gap-gutter-sm rounded-sm px-gutter-sm py-gutter-sm transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-subdued ${
                        isActive
                          ? 'bg-surface-elevated text-text-primary'
                          : 'text-text-secondary hover:bg-surface-elevated/60 hover:text-text-primary'
                      }`}
                    >
                      <span className="font-body text-body-sm truncate">
                        {conversation.title}
                      </span>
                      <button
                        type="button"
                        aria-label={`Delete ${conversation.title}`}
                        onClick={(event) => {
                          event.stopPropagation();
                          onDeleteConversation(conversation.id);
                        }}
                        className={`inline-flex items-center justify-center w-6 h-6 shrink-0 rounded-sm text-text-secondary hover:text-text-primary transition-opacity duration-state-change focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-subdued ${
                          isActive
                            ? 'opacity-100'
                            : 'opacity-0 group-hover:opacity-100 focus:opacity-100'
                        }`}
                      >
                        <span
                          className="material-symbols-outlined text-[16px]"
                          aria-hidden="true"
                        >
                          delete
                        </span>
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </nav>
      </div>

      {/* Bottom Utility Links */}
      <div className={`p-gutter-lg border-t border-border-subdued/30 flex flex-col gap-gutter-xs shrink-0 ${isMobile ? 'pb-[max(16px,env(safe-area-inset-bottom))]' : ''}`}>
        <button
          type="button"
          className="flex items-center gap-gutter-sm px-gutter-sm py-gutter-sm rounded-sm text-text-secondary hover:bg-surface-elevated/60 hover:text-text-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-subdued"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            settings
          </span>
          <span className="font-label text-label-md">Settings</span>
        </button>
        <button
          type="button"
          className="flex items-center gap-gutter-sm px-gutter-sm py-gutter-sm rounded-sm text-text-secondary hover:bg-surface-elevated/60 hover:text-text-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-subdued"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            help
          </span>
          <span className="font-label text-label-md">Help &amp; Support</span>
        </button>

        {onLogout && (
          <button
            type="button"
            onClick={() => {
              onLogout();
              if (isMobile) onClose();
            }}
            className="flex items-center gap-gutter-sm px-gutter-sm py-gutter-sm rounded-sm text-text-secondary hover:bg-surface-elevated/60 hover:text-text-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-subdued"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              logout
            </span>
            <span className="font-label text-label-md">Log out</span>
          </button>
        )}

        {currentUser && (
          <div className="mt-gutter-sm pt-gutter-sm border-t border-border-subdued/30 flex items-center gap-gutter-md px-gutter-sm py-gutter-xs min-w-0">
            <div className="w-8 h-8 rounded-full bg-surface-elevated border border-border-subdued/60 flex items-center justify-center shrink-0">
              <span className="font-label text-label-sm text-text-primary">
                {getInitials(currentUser)}
              </span>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-label text-label-md text-text-primary truncate">
                {currentUser.displayName || 'Chatly User'}
              </span>
              {currentUser.email && (
                <span className="font-label text-label-sm text-text-muted truncate">
                  {currentUser.email}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default function Sidebar({
  conversations,
  activeConversationId,
  isDesktopOpen,
  isMobileOpen,
  currentUser,
  onLogout,
  onSelectConversation,
  onDeleteConversation,
  onNewChat,
  onCloseDesktop,
  onCloseMobile,
}) {
  return (
    <>
      {/* Desktop Persistent Sidebar */}
      {isDesktopOpen && (
        <aside className="hidden md:flex md:w-[228px] lg:w-[260px] shrink-0 h-screen h-[100dvh] sticky top-0 bg-sidebar-bg border-r border-border-subdued/40 flex-col justify-between transition-opacity duration-drawer-slide ease-drawer-slide">
          <SidebarContent
            conversations={conversations}
            activeConversationId={activeConversationId}
            currentUser={currentUser}
            onLogout={onLogout}
            onSelectConversation={onSelectConversation}
            onDeleteConversation={onDeleteConversation}
            onNewChat={onNewChat}
            onClose={onCloseDesktop}
          />
        </aside>
      )}

      {/* Mobile Slide-out Navigation Drawer */}
      {isMobileOpen && (
        <div className="md:hidden fixed inset-0 z-40 flex">
          <div
            className="fixed inset-0 bg-primary-bg/80"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative w-[280px] max-w-[85vw] h-full max-h-[100dvh] bg-sidebar-bg border-r border-border-subdued/50 flex flex-col justify-between z-50">
            <SidebarContent
              conversations={conversations}
              activeConversationId={activeConversationId}
              currentUser={currentUser}
              onLogout={onLogout}
              onSelectConversation={onSelectConversation}
              onDeleteConversation={onDeleteConversation}
              onNewChat={onNewChat}
              onClose={onCloseMobile}
              isMobile
            />
          </aside>
        </div>
      )}
    </>
  );
}
