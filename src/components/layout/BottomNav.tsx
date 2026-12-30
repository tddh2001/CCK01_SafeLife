import { BookOpen, LayoutGrid, MoreHorizontal, ShoppingCart, Utensils } from 'lucide-react';
import type { AppRoute } from '../../types/foodwise';

interface BottomNavProps {
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

const MOBILE_TABS: Array<{
  id: AppRoute;
  label: string;
  icon: typeof LayoutGrid;
}> = [
  { id: 'dashboard', label: 'Tổng quan', icon: LayoutGrid },
  { id: 'recipes', label: 'Món ăn', icon: BookOpen },
  { id: 'meal-plan', label: 'Thực đơn', icon: Utensils },
  { id: 'shopping', label: 'Đi chợ', icon: ShoppingCart },
  { id: 'more', label: 'Thêm', icon: MoreHorizontal },
];

function resolveMobileActive(route: AppRoute): AppRoute {
  if (route === 'cook-from-fridge') return 'recipes';
  if (route === 'fridge' || route === 'food-detail' || route === 'family' || route === 'data') {
    return 'more';
  }
  return route;
}

export function BottomNav({ activeRoute, onNavigate }: BottomNavProps) {
  const highlighted = resolveMobileActive(activeRoute);

  return (
    <nav
      aria-label="Điều hướng trên điện thoại"
      className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-fw-surface border-t border-fw-border px-2 py-1.5"
    >
      <div className="grid grid-cols-5 gap-1">
        {MOBILE_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = highlighted === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.id)}
              className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-lg text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive ? 'text-fw-green bg-fw-green-soft/70' : 'text-fw-muted hover:text-fw-ink'
              }`}
            >
              <Icon className="h-[19px] w-[19px]" strokeWidth={isActive ? 2.2 : 1.8} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
