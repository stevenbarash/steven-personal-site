'use client';

import { useEffect, useRef, useState } from 'react';
import { getAppById, START_MENU_ITEMS, type StartMenuItem } from '@/features/desktop/navigation';
import type { DesktopAppId } from '@/features/desktop/types';
import { Win95Icon } from './Win95Icon';

interface StartMenuProps {
  isOpen: boolean;
  onClose: (restoreStartFocus?: boolean) => void;
  onShutDown?: () => void;
  onNavigate: (id: DesktopAppId) => void;
}

const actionableIndexes = START_MENU_ITEMS.flatMap((item, index) => item.type === 'separator' ? [] : [index]);

export const StartMenu: React.FC<StartMenuProps> = ({ isOpen, onClose, onShutDown, onNavigate }) => {
  const menuRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  const focusItemAt = (index: number) => {
    setHighlightedIndex(index);
    itemRefs.current[index]?.focus();
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        const startBtn = document.getElementById('start-button');
        if (startBtn && startBtn.contains(e.target as Node)) return;
        onClose();
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose(true);
    };

    if (!isOpen) return;
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    itemRefs.current[actionableIndexes[0]]?.focus();

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  const handleItemClick = (item: StartMenuItem) => {
    if (item.type === 'separator') return;

    if (item.type === 'shutdown') onShutDown?.();
    else onNavigate(item.appId);
    onClose();
  };

  const handleMenuKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!actionableIndexes.length) return;

    const currentPosition = Math.max(0, actionableIndexes.indexOf(highlightedIndex));

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIndex = actionableIndexes[(currentPosition + 1) % actionableIndexes.length];
      focusItemAt(nextIndex);
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const nextIndex = actionableIndexes[(currentPosition - 1 + actionableIndexes.length) % actionableIndexes.length];
      focusItemAt(nextIndex);
      return;
    }

    if (e.key === 'Home') {
      e.preventDefault();
      focusItemAt(actionableIndexes[0]);
      return;
    }

    if (e.key === 'End') {
      e.preventDefault();
      focusItemAt(actionableIndexes[actionableIndexes.length - 1]);
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      if (highlightedIndex >= 0) handleItemClick(START_MENU_ITEMS[highlightedIndex]);
    }
  };

  if (!isOpen) return null;

  return (
    <div ref={menuRef} className="win95-start-menu" role="menu" aria-label="Start" onKeyDown={handleMenuKeyDown}>
      <div className="win95-start-menu-sidebar">
        <span className="win95-start-menu-sidebar-text">
          <strong>Steven</strong>98
        </span>
      </div>

      <div className="win95-start-menu-items">
        {START_MENU_ITEMS.map((item, index) => {
          if (item.type === 'separator') {
            return <div key={`sep-${index}`} className="win95-start-menu-separator" />;
          }
          const app = item.type === 'app' ? getAppById(item.appId) : undefined;
          const label = item.type === 'shutdown' ? 'Shut Down...' : app?.placements.start?.label;
          return (
            <button
              key={item.type === 'app' ? item.appId : item.type}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              className={`win95-start-menu-item ${highlightedIndex === index ? 'is-focused' : ''}`}
              role="menuitem"
              type="button"
              id={`start-menu-item-${index}`}
              onClick={() => handleItemClick(item)}
              onMouseEnter={() => setHighlightedIndex(index)}
              onFocus={() => setHighlightedIndex(index)}
            >
              {app && <Win95Icon name={app.icon} size={32} className="win95-start-menu-icon" />}
              {item.type === 'shutdown' && <Win95Icon name="powerOff" size={32} className="win95-start-menu-icon" />}
              <span className="win95-start-menu-label">{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
