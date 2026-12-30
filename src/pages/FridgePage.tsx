import { EmptySlot } from '../components/layout/EmptySlot';
import type { AppRoute } from '../types/foodwise';

interface FridgePageProps {
  onNavigate: (route: AppRoute) => void;
}

export function FridgePage({ onNavigate }: FridgePageProps) {
  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-fw-ink">Tủ lạnh</h1>
          <p className="text-sm text-fw-muted mt-1">
            Vùng hiển thị tổng số món trong tủ và số món nên dùng sớm
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('food-detail')}
          className="px-4 py-2 rounded-lg bg-fw-green text-white text-sm font-medium hover:bg-fw-green-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          + Cất vào tủ (khung)
        </button>
      </header>

      <section className="bg-fw-surface border border-fw-border rounded-2xl p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs text-fw-muted">
          <div className="fw-empty-zone rounded-lg px-3 py-2.5">Tìm theo tên</div>
          <div className="fw-empty-zone rounded-lg px-3 py-2.5">Nhóm: Tất cả</div>
          <div className="fw-empty-zone rounded-lg px-3 py-2.5">Ngăn: Tất cả</div>
          <div className="fw-empty-zone rounded-lg px-3 py-2.5">Sắp xếp: Ngày ưu tiên</div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="space-y-2">
          <h2 className="text-xs font-semibold text-fw-muted uppercase tracking-wide">
            Nên dùng sớm
          </h2>
          <EmptySlot
            title="Nhóm thực phẩm nên dùng sớm (rỗng)"
            description="Mỗi dòng sẽ có tên món, hạn dùng, nút giảm/tăng số lượng (- / +) và liên kết mở Chi tiết thực phẩm."
            minHeight="min-h-[120px]"
            action={
              <button
                type="button"
                onClick={() => onNavigate('food-detail')}
                className="text-xs font-medium text-fw-green hover:underline cursor-pointer"
              >
                Xem khung trang Chi tiết thực phẩm →
              </button>
            }
          />
        </div>

        <div className="space-y-2">
          <h2 className="text-xs font-semibold text-fw-muted uppercase tracking-wide">
            Còn lại
          </h2>
          <EmptySlot
            title="Nhóm thực phẩm còn thời gian (rỗng)"
            description="Khu vực liệt kê các món còn hạn dài hoặc không theo dõi ngày."
            minHeight="min-h-[96px]"
          />
        </div>

        <div className="space-y-2">
          <h2 className="text-xs font-semibold text-fw-muted uppercase tracking-wide">
            Đã hết
          </h2>
          <EmptySlot
            title="Nhóm thực phẩm số lượng về 0 (rỗng)"
            description="Chứa các món đã dùng hết hoặc đã bỏ hết."
            minHeight="min-h-[80px]"
          />
        </div>
      </section>

      <div className="bg-fw-green/95 text-white rounded-xl p-3.5 flex items-center justify-center">
        <button
          type="button"
          onClick={() => onNavigate('cook-from-fridge')}
          className="text-sm font-medium hover:underline whitespace-nowrap cursor-pointer"
        >
          Tạo món ăn từ nguyên liệu trong tủ →
        </button>
      </div>
    </div>
  );
}
