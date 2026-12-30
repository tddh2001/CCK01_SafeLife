import { ChevronLeft, ChevronRight } from 'lucide-react';
import { EmptySlot } from '../components/layout/EmptySlot';
import type { AppRoute } from '../types/foodwise';

interface ShoppingListPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function ShoppingListPage({ onNavigate }: ShoppingListPageProps) {
  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-fw-ink">Đi chợ</h1>
          <p className="text-sm text-fw-muted mt-1">
            Danh sách tự lập từ thực đơn tuần và trừ đồ đang có trong tủ
          </p>
        </div>
        <span className="px-4 py-2 rounded-lg bg-fw-green text-white text-sm font-medium whitespace-nowrap shrink-0">
          Chia sẻ (khung)
        </span>
      </header>

      <section className="bg-fw-surface border border-fw-border rounded-2xl p-4 flex items-center justify-between gap-4">
        <span className="p-2 rounded-lg border border-fw-border text-fw-muted">
          <ChevronLeft className="h-4 w-4" />
        </span>
        <div className="text-center space-y-0.5">
          <p className="text-sm font-semibold text-fw-ink">Tuần đang chọn</p>
          <button
            type="button"
            onClick={() => onNavigate('meal-plan')}
            className="text-xs font-medium text-fw-green hover:underline cursor-pointer"
          >
            Xem thực đơn tuần này
          </button>
        </div>
        <span className="p-2 rounded-lg border border-fw-border text-fw-muted">
          <ChevronRight className="h-4 w-4" />
        </span>
      </section>

      <section className="space-y-4">
        <EmptySlot
          title="Thanh tiến độ đã mua / còn phải mua"
          description="Sẽ cập nhật khi tích chọn từng món trong danh sách."
          minHeight="min-h-[68px]"
          className="p-4"
        />

        <div className="grid grid-cols-2 gap-2 p-1 bg-fw-surface border border-fw-border rounded-xl text-xs font-medium text-center">
          <div className="py-2 rounded-lg bg-fw-surface-muted text-fw-ink">Tất cả</div>
          <div className="py-2 rounded-lg text-fw-muted">Còn phải mua</div>
        </div>

        <EmptySlot
          title="Danh sách nguyên liệu cần mua theo nhóm (rỗng)"
          description="Mỗi mục sẽ có ô tích đã mua, tên nguyên liệu, số lượng, món ăn sử dụng và nút Cất vào tủ."
          minHeight="min-h-[200px]"
        />
      </section>
    </div>
  );
}
