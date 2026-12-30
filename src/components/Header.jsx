import React, { useEffect, useRef, useState } from 'react';
import { MODELS } from '../data/chatData.js';

export default function Header({
  selectedModel,
  onSelectModel,
  isDesktopSidebarOpen,
  onOpenDesktopSidebar,
  onOpenMobileSidebar,
  onNewChat,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header className="min-h-14 shrink-0 sticky top-0 z-20 px-gutter-md sm:px-gutter-lg md:px-gutter-xl pt-[env(safe-area-inset-top)] flex items-center justify-between bg-primary-bg border-b border-border-subdued/25">
      <div className="flex items-center gap-gutter-md">
        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          aria-label="Open navigation menu"
          className="md:hidden inline-flex items-center justify-center w-10 h-10 -ml-2 rounded-sm text-text-secondary hover:bg-surface-elevated hover:text-text-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-subdued"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            menu
          </span>
        </button>

        {/* Desktop Expand Sidebar Trigger */}
        {!isDesktopSidebarOpen && (
          <button
            type="button"
            onClick={onOpenDesktopSidebar}
            aria-label="Expand sidebar"
            className="hidden md:inline-flex items-center justify-center w-8 h-8 rounded-sm text-text-secondary hover:bg-surface-elevated hover:text-text-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-subdued"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              left_panel_open
            </span>
          </button>
        )}

        {/* Model Selector Dropdown */}
        <div ref={dropdownRef} className="relative inline-block">
          <button
            type="button"
            aria-haspopup="true"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded bg-sidebar-bg border border-border-subdued/50 text-text-primary font-label text-label-md hover:bg-surface-elevated transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-subdued"
          >
            <span>{selectedModel}</span>
            <span
              className="material-symbols-outlined text-[18px] text-text-secondary"
              aria-hidden="true"
            >
              expand_more
            </span>
          </button>

          {menuOpen && (
            <ul
              role="menu"
              className="absolute left-0 mt-gutter-xs w-[min(15rem,calc(100vw-2rem))] rounded-md bg-sidebar-bg border border-border-subdued p-gutter-xs z-30"
            >
              {MODELS.map((model) => {
                const isSelected = model.id === selectedModel;
                return (
                  <li key={model.id} role="none">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        onSelectModel(model.id);
                        setMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-gutter-md py-gutter-sm rounded-sm text-left transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-subdued ${
                        isSelected
                          ? 'bg-surface-elevated text-text-primary'
                          : 'text-text-secondary hover:bg-surface-elevated hover:text-text-primary'
                      }`}
                    >
                      <span className="flex flex-col">
                        <span className="font-label text-label-md">{model.label}</span>
                        <span
                          className={`font-label text-label-sm ${
                            isSelected ? 'text-text-secondary' : 'text-text-muted'
                          }`}
                        >
                          {model.description}
                        </span>
                      </span>
                      {isSelected && (
                        <span
                          className="material-symbols-outlined text-[16px] text-text-primary"
                          aria-hidden="true"
                        >
                          check
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>

      <div className="flex items-center gap-gutter-sm">
        <button
          type="button"
          onClick={onNewChat}
          aria-label="New conversation"
          className="inline-flex items-center justify-center w-9 h-9 md:w-8 md:h-8 rounded-sm text-text-secondary hover:bg-surface-elevated hover:text-text-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-subdued"
        >
          <span
            className="material-symbols-outlined text-[20px] md:text-[18px]"
            aria-hidden="true"
          >
            edit_square
          </span>
        </button>
      </div>
    </header>
  );
}
