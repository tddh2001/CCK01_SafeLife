import { ChevronLeft, ChevronRight } from 'lucide-react';
import { EmptySlot } from '../components/layout/EmptySlot';
import type { AppRoute } from '../types/foodwise';

interface MealPlanPageProps {
  onNavigate: (route: AppRoute) => void;
}

const WEEK_DAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

export function MealPlanPage({ onNavigate }: MealPlanPageProps) {
  return (
    <div className="space-y-6">
      <header className="bg-fw-surface border border-fw-border rounded-2xl p-5 space-y-5">
        <div className="flex items-center justify-between gap-4">
          <span className="p-2 rounded-lg border border-fw-border text-fw-muted">
            <ChevronLeft className="h-4 w-4" />
          </span>
          <div className="text-center">
            <h1 className="text-lg sm:text-xl font-bold text-fw-ink">Thực đơn tuần</h1>
            <p className="text-xs text-fw-muted mt-0.5">Khoảng ngày của tuần đang xem</p>
          </div>
          <span className="p-2 rounded-lg border border-fw-border text-fw-muted">
            <ChevronRight className="h-4 w-4" />
          </span>
        </div>

        <div className="grid grid-cols-7 gap-2 text-center">
          {WEEK_DAYS.map((day) => (
            <div
              key={day}
              className="fw-empty-zone rounded-xl py-2.5 px-1 text-xs font-medium text-fw-muted"
            >
              <div>{day}</div>
              <div className="mt-1 text-fw-ink">—</div>
            </div>
          ))}
        </div>
      </header>

      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-base font-semibold text-fw-ink">Thực đơn trong ngày đang chọn</h2>
          <span className="text-xs text-fw-muted">Khẩu phần mặc định: 4 người</span>
        </div>

        <EmptySlot
          title="Danh sách món trong ngày (Món mặn · Món rau · Món canh)"
          description="Mỗi món sẽ hiển thị nguyên liệu, trạng thái có sẵn trong tủ và nút đổi sang món khác."
          minHeight="min-h-[120px]"
        />

        <div className="fw-empty-zone rounded-xl py-3 px-4 text-center text-sm text-fw-muted">
          + Thêm món cho hôm nay
        </div>
      </section>

      <section className="bg-fw-surface border border-fw-border rounded-2xl p-5 space-y-3">
        <h2 className="text-base font-semibold text-fw-ink">Tuần này chưa có thực đơn</h2>
        <p className="text-sm text-fw-muted leading-relaxed">
          Vùng chức năng tạo thực đơn 7 ngày, mỗi ngày gồm món mặn, món rau, món canh; tránh món cả
          nhà kiêng và ưu tiên đồ đang có trong tủ lạnh.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div className="py-2.5 px-4 rounded-lg bg-fw-green text-white text-sm font-medium text-center">
            Tạo thực đơn tuần (khung)
          </div>
          <button
            type="button"
            onClick={() => onNavigate('shopping')}
            className="py-2.5 px-4 rounded-lg bg-fw-amber text-white text-sm font-medium text-center cursor-pointer"
          >
            Xem khung Danh sách đi chợ →
          </button>
        </div>
      </section>
    </div>
  );
}
