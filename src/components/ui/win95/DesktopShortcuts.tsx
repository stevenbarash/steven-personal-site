'use client';

import { useState } from 'react';
import { getAppsForPlacement } from '@/features/desktop/app-catalog';
import type { DesktopAppId } from '@/features/desktop/types';
import { Win95Icon } from './Win95Icon';

interface DesktopShortcutsProps {
  onNavigate: (id: DesktopAppId) => void;
}

const desktopApps = getAppsForPlacement('desktop');

export const DesktopShortcuts: React.FC<DesktopShortcutsProps> = ({ onNavigate }) => {
  const [selectedId, setSelectedId] = useState<DesktopAppId | null>(null);

  return (
    <nav className="win95-desktop-shortcuts" aria-label="Desktop shortcuts">
      {desktopApps.map((app) => (
        <button
          key={app.id}
          type="button"
          className={`win95-desktop-icon win95-desktop-shortcut ${selectedId === app.id ? 'selected' : ''}`}
          aria-label={`Open ${app.placement.label}`}
          aria-pressed={selectedId === app.id}
          onClick={() => setSelectedId(app.id)}
          onDoubleClick={() => onNavigate(app.id)}
          onPointerUp={(event) => {
            if (event.pointerType !== 'mouse') {
              event.preventDefault();
              onNavigate(app.id);
            }
          }}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              onNavigate(app.id);
            }
          }}
        >
          <Win95Icon name={app.icon} size={32} />
          <span className="win95-icon-label">{app.placement.label}</span>
        </button>
      ))}
    </nav>
  );
};
