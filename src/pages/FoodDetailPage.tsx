import { EmptySlot } from '../components/layout/EmptySlot';
import type { AppRoute } from '../types/foodwise';

interface FoodDetailPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function FoodDetailPage({ onNavigate }: FoodDetailPageProps) {
  return (
    <div className="space-y-6">
      <div>
        <button
          type="button"
          onClick={() => onNavigate('fridge')}
          className="text-sm text-fw-green hover:underline cursor-pointer"
        >
          ← Quay lại Tủ lạnh
        </button>
      </div>

      <section className="bg-fw-surface border border-fw-border rounded-2xl p-6 space-y-5">
        <EmptySlot
          title="Tiêu đề thực phẩm, nhãn trạng thái và số lượng còn lại"
          description="Sẽ hiển thị tên món, số ngày còn lại hoặc quá hạn, lời nhắc tự kiểm tra trước khi dùng."
          minHeight="min-h-[100px]"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="fw-empty-zone rounded-lg py-2.5 px-4 text-center text-sm font-medium text-fw-green">
            Nút Dùng (mở hộp thoại Ghi nhận đã dùng)
          </div>
          <div className="fw-empty-zone rounded-lg py-2.5 px-4 text-center text-sm font-medium text-fw-muted">
            Nút Bỏ đi (mở hộp thoại Ghi nhận bỏ đi)
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <section className="bg-fw-surface border border-fw-border rounded-2xl p-5 space-y-4">
          <h2 className="text-base font-semibold text-fw-ink">Thông tin</h2>
          <div className="divide-y divide-fw-border text-sm">
            {[
              'Nhóm',
              'Hạn trên bao bì',
              'Ngày mua',
              'Ngăn',
              'Ghi chú',
              'Cập nhật gần nhất',
            ].map((field) => (
              <div key={field} className="py-2.5 flex items-center justify-between gap-4">
                <span className="text-fw-muted">{field}</span>
                <span className="text-xs text-fw-muted">—</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-fw-green">Ngưỡng nhắc việc là gì?</p>
        </section>

        <section className="bg-fw-surface border border-fw-border rounded-2xl p-5 space-y-4">
          <h2 className="text-base font-semibold text-fw-ink">Lịch sử</h2>
          <EmptySlot
            title="Nhật ký dùng / bỏ đi của món này (rỗng)"
            description="Sẽ hiển thị từng lần ghi nhận kèm nút Xóa ghi nhận."
            minHeight="min-h-[180px]"
          />
        </section>
      </div>
    </div>
  );
}
