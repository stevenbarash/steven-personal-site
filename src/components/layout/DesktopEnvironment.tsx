'use client';

import { useState, useCallback, useEffect, useRef, type ReactNode } from 'react';
import { Windows95Layout } from '@/components/layout/Windows95Layout';
import { Taskbar } from '@/components/ui/win95/Taskbar';
import { DesktopShortcuts } from '@/components/ui/win95/DesktopShortcuts';
import { getAppById, getAppByLegacyAppId, getAppByLegacySectionId } from '@/features/desktop/navigation';
import type { DesktopAppId } from '@/features/desktop/types';
import { useIsDesktop } from '@/hooks/useIsDesktop';
import type { WindowState } from '@/types';

interface DesktopEnvironmentProps {
  apps: Record<DesktopAppId, ReactNode>;
  statusText: Record<DesktopAppId, string>;
}

export function DesktopEnvironment({ apps, statusText }: DesktopEnvironmentProps) {
  const [windowState, setWindowState] = useState<WindowState>('normal');
  const [activeAppId, setActiveAppId] = useState<DesktopAppId>('home');
  const [isShutdown, setIsShutdown] = useState(false);
  const restartButtonRef = useRef<HTMLButtonElement>(null);
  const previousApp = useRef<DesktopAppId>('home');

  useEffect(() => {
    const syncLocation = () => {
      const url = new URL(window.location.href);
      const requested = url.searchParams.get('app');
      const app = requested === null
        ? getAppByLegacySectionId(url.hash.slice(1))
        : getAppByLegacyAppId(requested);

      if (requested === null && app?.legacyAppId) {
        url.searchParams.set('app', app.legacyAppId);
        url.hash = '';
        window.history.replaceState(null, '', url);
      } else if (requested !== null && !app) {
        url.searchParams.delete('app');
        url.hash = '';
        window.history.replaceState(null, '', url);
      }

      setActiveAppId(app?.id ?? 'home');
      setWindowState('normal');
    };

    const initialSync = window.requestAnimationFrame(syncLocation);
    window.addEventListener('popstate', syncLocation);
    return () => {
      window.cancelAnimationFrame(initialSync);
      window.removeEventListener('popstate', syncLocation);
    };
  }, []);

  useEffect(() => {
    const previous = previousApp.current;
    previousApp.current = activeAppId;
    if (activeAppId === 'home' && previous !== 'home') {
      const launcher = document.querySelector<HTMLElement>(`[data-launcher-for="${previous}"]`);
      (launcher ?? document.getElementById('start-button'))?.focus();
    }
  }, [activeAppId]);

  const openApp = useCallback((id: DesktopAppId) => {
    const url = new URL(window.location.href);
    const app = getAppById(id);
    if (app?.legacyAppId) url.searchParams.set('app', app.legacyAppId);
    else url.searchParams.delete('app');
    url.hash = '';
    if (url.href !== window.location.href) window.history.pushState(null, '', url);
    setActiveAppId(id);
    setWindowState('normal');
  }, []);

  const handleMinimize = useCallback(() => {
    setWindowState('minimized');
  }, []);

  const handleMaximize = useCallback(() => {
    setWindowState(prev => prev === 'maximized' ? 'normal' : 'maximized');
  }, []);

  const handleClose = useCallback(() => {
    if (activeAppId === 'home') setWindowState('closed');
    else openApp('home');
  }, [activeAppId, openApp]);

  const handleTaskbarClick = useCallback(() => {
    setWindowState(prev => prev === 'minimized' ? 'normal' : 'minimized');
  }, []);

  const handleShutDown = useCallback(() => {
    setWindowState('closed');
    setIsShutdown(true);
  }, []);

  const handleRestart = useCallback(() => {
    setIsShutdown(false);
    setWindowState('normal');
    window.requestAnimationFrame(() => document.getElementById('start-button')?.focus());
  }, []);

  useEffect(() => {
    if (!isShutdown) return;

    const trapDialogFocus = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        handleRestart();
        return;
      }

      if (event.key === 'Tab') {
        event.preventDefault();
        restartButtonRef.current?.focus();
      }
    };

    restartButtonRef.current?.focus();
    document.addEventListener('keydown', trapDialogFocus, true);
    return () => document.removeEventListener('keydown', trapDialogFocus, true);
  }, [handleRestart, isShutdown]);

  const isDesktop = useIsDesktop();
  const isWindowVisible = windowState === 'normal' || windowState === 'maximized';
  const { chrome } = getAppById(activeAppId)!;

  return (
    <>
      <main
        id="main-content"
        tabIndex={-1}
        inert={isShutdown || undefined}
        className={`win95-desktop-main min-h-screen relative ${
          windowState === 'maximized' ? 'p-0' : 'p-[8px]'
        }`}
        style={{ background: '#008080' }}
      >
        <a className="win95-skip-link" href="#main-content">Skip to main content</a>
        <DesktopShortcuts onNavigate={openApp} />

        {isWindowVisible && (
          <Windows95Layout
            key={activeAppId}
            title={chrome.title}
            onMinimize={handleMinimize}
            onMaximize={handleMaximize}
            onClose={handleClose}
            isMaximized={windowState === 'maximized'}
            isDesktop={isDesktop}
            onNavigate={openApp}
            onShutDown={handleShutDown}
            statusText={statusText[activeAppId]}
            statusPaneLabel={chrome.pathLabel}
            focusOnMount={activeAppId !== 'home'}
          >
            {apps[activeAppId]}
          </Windows95Layout>
        )}
      </main>

      <Taskbar
        windowState={windowState}
        onTaskbarClick={handleTaskbarClick}
        onShutDown={handleShutDown}
        onNavigate={openApp}
        activeProgram={chrome.programLabel}
        isInert={isShutdown}
      />

      {isShutdown && (
        <div
          className="win95-shutdown-screen"
          role="dialog"
          aria-modal="true"
          aria-label="Shut down computer"
        >
          <div className="win95-shutdown-message">
            <h2 id="shutdown-title">It&apos;s now safe to turn off your computer.</h2>
            <button ref={restartButtonRef} type="button" className="win95-button" onClick={handleRestart} aria-label="Restart computer">
              Restart
            </button>
          </div>
        </div>
      )}
    </>
  );
}
