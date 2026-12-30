import { EmptySlot } from '../components/layout/EmptySlot';
import { REMINDER_STATUS_RULES, REPORT_RANGE_OPTIONS } from '../constants/navigation';
import type { AppRoute } from '../types/foodwise';

interface DashboardPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function DashboardPage({ onNavigate }: DashboardPageProps) {
  return (
    <div className="space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-fw-ink">Tổng quan</h1>
          <p className="text-sm text-fw-muted mt-1">
            Vùng hiển thị lời chào theo tên người dùng và ngày hiện tại trên thiết bị
          </p>
        </div>
      </header>

      <section className="bg-fw-surface border border-fw-border rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold text-fw-ink">Cần chú ý</h2>
            <p className="text-xs text-fw-muted mt-0.5">Hãy tự kiểm tra trước khi dùng.</p>
          </div>
          <span className="text-xs font-medium text-fw-green">
            Ngưỡng nhắc việc là gì?
          </span>
        </div>

        <EmptySlot
          title="Danh sách thực phẩm cần dùng trước (rỗng)"
          description="Sẽ hiển thị các món hết hạn hôm nay, đã quá ngày ưu tiên hoặc cần sử dụng sớm cùng các nút Đề xuất món, Dùng và Bỏ đi."
          minHeight="min-h-[150px]"
        />

        <div className="pt-2 border-t border-fw-border">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs text-fw-muted">
            {REMINDER_STATUS_RULES.map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-2 py-1">
                <span className="font-medium text-fw-ink">{item.label}</span>
                <span>{item.rule}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-fw-surface border border-fw-border rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-fw-ink">Hôm nay ăn gì? Gợi ý từ tủ lạnh</h2>
          <button
            type="button"
            onClick={() => onNavigate('meal-plan')}
            className="text-xs font-medium text-fw-green hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            Xem thực đơn
          </button>
        </div>

        <EmptySlot
          title="Danh sách gợi ý món ăn (rỗng)"
          description="Sẽ liệt kê các món nấu được từ đồ đang có kèm trạng thái Đủ nguyên liệu hoặc Cần mua..."
          minHeight="min-h-[110px]"
        />
      </section>

      <section className="bg-fw-surface border border-fw-border rounded-2xl p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-fw-ink">Báo cáo</h2>
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-fw-muted">
            {REPORT_RANGE_OPTIONS.map((option) => (
              <span
                key={option}
                className="px-3 py-1.5 rounded-lg border border-fw-border bg-fw-surface-muted whitespace-nowrap"
              >
                {option}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <EmptySlot
            title="Lần đã dùng"
            description="Đơn vị: lần ghi nhận"
            minHeight="min-h-[88px]"
          />
          <EmptySlot
            title="Lần đã bỏ"
            description="Đơn vị: lần ghi nhận"
            minHeight="min-h-[88px]"
          />
          <EmptySlot
            title="Nhóm bị bỏ nhiều nhất"
            description="Chưa có dữ liệu"
            minHeight="min-h-[88px]"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <EmptySlot
            title="Số lần bỏ theo nhóm"
            description="Vùng biểu đồ ngang phân bố theo nhóm thực phẩm."
            minHeight="min-h-[120px]"
          />
          <EmptySlot
            title="Số lần bỏ theo lý do"
            description="Vùng biểu đồ ngang phân bố theo lý do bỏ đi."
            minHeight="min-h-[120px]"
          />
        </div>

        <EmptySlot
          title="Chi tiết số lượng theo từng món"
          description="Sẽ gồm 2 bảng Đã bỏ và Đã dùng (cộng riêng theo đơn vị g/kg, ml/lít, quả, hộp...). Phía cuối có nút In báo cáo."
          minHeight="min-h-[120px]"
        />
      </section>
    </div>
  );
}
