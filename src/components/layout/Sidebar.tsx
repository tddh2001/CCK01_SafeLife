import {
  BookOpen,
  Database,
  LayoutGrid,
  Refrigerator,
  ShoppingCart,
  User,
  Users,
  Utensils,
} from 'lucide-react';
import { DESKTOP_NAV_ITEMS } from '../../constants/navigation';
import type { AppRoute } from '../../types/foodwise';
import { BrandMark } from './BrandMark';

interface SidebarProps {
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  userName: string | null;
}

const ROUTE_ICONS: Record<string, typeof LayoutGrid> = {
  dashboard: LayoutGrid,
  recipes: BookOpen,
  'meal-plan': Utensils,
  shopping: ShoppingCart,
  fridge: Refrigerator,
  family: Users,
  data: Database,
};

function resolveSidebarActive(route: AppRoute): AppRoute {
  if (route === 'cook-from-fridge') return 'recipes';
  if (route === 'food-detail') return 'fridge';
  return route;
}

export function Sidebar({ activeRoute, onNavigate, userName }: SidebarProps) {
  const highlighted = resolveSidebarActive(activeRoute);

  return (
    <aside className="hidden md:flex md:flex-col md:w-60 md:shrink-0 md:sticky md:top-0 md:h-screen bg-fw-surface border-r border-fw-border px-3 py-5">
      <div className="px-3 mb-6">
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fw-green rounded-lg"
        >
          <BrandMark />
        </button>
      </div>

      <nav className="flex-1 space-y-1" aria-label="Điều hướng chính">
        {DESKTOP_NAV_ITEMS.map((item) => {
          const Icon = ROUTE_ICONS[item.id] ?? LayoutGrid;
          const isActive = highlighted === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fw-green ${
                isActive
                  ? 'bg-fw-green-soft text-fw-green'
                  : 'text-fw-muted hover:bg-fw-surface-muted hover:text-fw-ink'
              }`}
            >
              <Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={isActive ? 2.2 : 1.8} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-6 pt-4 border-t border-fw-border px-3 space-y-2.5">
        <div className="flex items-center gap-2 text-xs text-fw-muted">
          <span className="truncate font-medium text-fw-ink">Xem nhanh màn phụ</span>
        </div>
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-fw-muted">
          <button
            type="button"
            onClick={() => onNavigate('login')}
            className={`hover:text-fw-ink transition-colors whitespace-nowrap cursor-pointer ${
              activeRoute === 'login' ? 'text-fw-green font-semibold' : ''
            }`}
          >
            Đăng nhập
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => onNavigate('welcome')}
            className={`hover:text-fw-ink transition-colors whitespace-nowrap cursor-pointer ${
              activeRoute === 'welcome' ? 'text-fw-green font-semibold' : ''
            }`}
          >
            Chào mừng
          </button>
        </div>

        <div className="pt-3 border-t border-fw-border flex items-center justify-between gap-2 text-sm">
          <span className="inline-flex items-center gap-2 text-fw-muted min-w-0">
            <User className="h-4 w-4 shrink-0" />
            <span className="truncate">{userName ?? 'Tên người dùng'}</span>
          </span>
          <button
            type="button"
            onClick={() => onNavigate('login')}
            className="text-xs font-medium text-fw-ink hover:text-fw-green transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Đăng xuất
          </button>
        </div>
      </div>
    </aside>
  );
}
