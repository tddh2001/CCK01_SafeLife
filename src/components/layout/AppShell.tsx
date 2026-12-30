import type { ReactNode } from 'react';
import type { AppRoute } from '../../types/foodwise';
import { BottomNav } from './BottomNav';
import { BrandMark } from './BrandMark';
import { Sidebar } from './Sidebar';

interface AppShellProps {
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  userName: string | null;
  children: ReactNode;
}

export function AppShell({ activeRoute, onNavigate, userName, children }: AppShellProps) {
  const isStandalone = activeRoute === 'login' || activeRoute === 'welcome';

  if (isStandalone) {
    return (
      <div className="min-h-screen fw-dot-bg flex flex-col">
        <div className="w-full max-w-5xl mx-auto px-4 pt-5 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="text-xs font-medium text-fw-muted hover:text-fw-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            ← Quay lại khung chính
          </button>
          <div className="flex items-center gap-3 text-xs text-fw-muted">
            <button
              type="button"
              onClick={() => onNavigate('login')}
              className={`whitespace-nowrap cursor-pointer ${
                activeRoute === 'login' ? 'text-fw-green font-semibold' : 'hover:text-fw-ink'
              }`}
            >
              Đăng nhập
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onNavigate('welcome')}
              className={`whitespace-nowrap cursor-pointer ${
                activeRoute === 'welcome' ? 'text-fw-green font-semibold' : 'hover:text-fw-ink'
              }`}
            >
              Chào mừng
            </button>
          </div>
        </div>
        <main className="flex-1 flex items-center justify-center px-4 py-10">{children}</main>
      </div>
    );
  }

  return (
    <div className="min-h-screen fw-dot-bg flex flex-col md:flex-row">
      <Sidebar activeRoute={activeRoute} onNavigate={onNavigate} userName={userName} />

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="md:hidden sticky top-0 z-20 bg-fw-surface border-b border-fw-border px-4 py-3 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="cursor-pointer"
          >
            <BrandMark size="sm" />
          </button>
          <span className="text-xs text-fw-muted whitespace-nowrap shrink-0">Khung cấu trúc</span>
        </header>

        <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 md:pb-10">
          {children}
        </main>
      </div>

      <BottomNav activeRoute={activeRoute} onNavigate={onNavigate} />
    </div>
  );
}
