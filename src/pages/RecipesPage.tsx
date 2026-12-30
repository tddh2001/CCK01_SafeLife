import { EmptySlot } from '../components/layout/EmptySlot';
import { DISH_CATEGORY_LABELS, MAIN_INGREDIENT_GROUPS } from '../constants/navigation';
import type { AppRoute } from '../types/foodwise';

interface RecipesPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function RecipesPage({ onNavigate }: RecipesPageProps) {
  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-fw-ink">Món ăn</h1>
          <p className="text-sm text-fw-muted mt-1">
            Sổ công thức của gia đình (chưa có dữ liệu món)
          </p>
        </div>
        <span className="px-4 py-2 rounded-lg bg-fw-green text-white text-sm font-medium whitespace-nowrap shrink-0">
          + Thêm món (khung)
        </span>
      </header>

      <div className="fw-empty-zone rounded-xl px-4 py-3 text-sm text-fw-muted">
        Tìm món hoặc nguyên liệu (khung ô tìm kiếm)
      </div>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-fw-ink">Nấu từ tủ lạnh</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            type="button"
            onClick={() => onNavigate('cook-from-fridge')}
            className="text-left rounded-xl bg-fw-green-soft border border-fw-border p-4 hover:border-fw-green/40 transition-colors cursor-pointer"
          >
            <p className="text-sm font-semibold text-fw-ink">Dùng đồ trong tủ</p>
            <p className="text-xs text-fw-muted mt-1">Mở khung gợi ý món</p>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('cook-from-fridge')}
            className="text-left rounded-xl bg-fw-green-soft border border-fw-border p-4 hover:border-fw-green/40 transition-colors cursor-pointer"
          >
            <p className="text-sm font-semibold text-fw-ink">Chọn nguyên liệu</p>
            <p className="text-xs text-fw-muted mt-1">Mở khung chọn nguyên liệu</p>
          </button>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-fw-ink">Theo nguyên liệu chính</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {MAIN_INGREDIENT_GROUPS.map((group) => (
            <EmptySlot
              key={group.id}
              title={group.label}
              description="Chưa có món"
              minHeight="min-h-[78px]"
              className="p-4"
            />
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-fw-ink">Theo loại món</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {DISH_CATEGORY_LABELS.map((category) => (
            <EmptySlot
              key={category.id}
              title={category.label}
              description="Chưa có món"
              minHeight="min-h-[82px]"
              className="p-4"
            />
          ))}
        </div>
      </section>
    </div>
  );
}
