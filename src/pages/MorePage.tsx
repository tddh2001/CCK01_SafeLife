import { ChevronRight, Database, Refrigerator, User, Users } from 'lucide-react';
import { MORE_MENU_ITEMS } from '../constants/navigation';
import type { AppRoute } from '../types/foodwise';

interface MorePageProps {
  onNavigate: (route: AppRoute) => void;
  userName: string | null;
}

const ICONS: Record<string, typeof Refrigerator> = {
  fridge: Refrigerator,
  family: Users,
  data: Database,
};

export function MorePage({ onNavigate, userName }: MorePageProps) {
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold text-fw-ink">Thêm</h1>

      <div className="space-y-3">
        {MORE_MENU_ITEMS.map((item) => {
          const Icon = ICONS[item.id] ?? Refrigerator;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="w-full bg-fw-surface border border-fw-border rounded-2xl p-4 flex items-center justify-between gap-4 text-left hover:border-fw-border-strong transition-colors cursor-pointer"
            >
              <span className="flex items-start gap-3 min-w-0">
                <Icon className="h-5 w-5 text-fw-muted shrink-0 mt-0.5" />
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-fw-ink">{item.label}</span>
                  {item.description && (
                    <span className="block text-xs text-fw-muted mt-0.5 leading-relaxed">
                      {item.description}
                    </span>
                  )}
                </span>
              </span>
              <ChevronRight className="h-4 w-4 text-fw-muted shrink-0" />
            </button>
          );
        })}

        <div className="bg-fw-surface border border-fw-border rounded-2xl p-4 flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2.5 text-sm text-fw-muted min-w-0">
            <User className="h-4 w-4 shrink-0" />
            <span className="truncate">{userName ?? 'Tên người dùng'}</span>
          </span>
          <button
            type="button"
            onClick={() => onNavigate('login')}
            className="text-sm font-medium text-fw-ink hover:text-fw-green whitespace-nowrap shrink-0 cursor-pointer"
          >
            Đăng xuất
          </button>
        </div>
      </div>
    </div>
  );
}
