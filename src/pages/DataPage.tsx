import { EmptySlot } from '../components/layout/EmptySlot';

const METRIC_LABELS = [
  'Số thực phẩm đã nhập',
  'Số lần xem cảnh báo',
  'Số lần ghi nhận đã dùng',
  'Số lần ghi nhận bỏ đi',
];

export function DataPage() {
  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-fw-ink">Dữ liệu</h1>
          <p className="text-sm text-fw-muted mt-1">
            Sao lưu, khôi phục, dữ liệu mẫu và đặt lại từ đầu
          </p>
        </div>
        <span className="px-4 py-2 rounded-lg bg-fw-green text-white text-sm font-medium whitespace-nowrap shrink-0">
          + Thêm thực phẩm (khung)
        </span>
      </header>

      <div className="bg-fw-surface border border-fw-border rounded-xl px-4 py-3 text-sm text-fw-muted">
        Dữ liệu chỉ lưu trên trình duyệt của thiết bị này. Hãy sao lưu thường xuyên.
      </div>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-fw-surface border border-fw-border rounded-2xl p-5 space-y-3">
          <h2 className="text-base font-semibold text-fw-ink">Sao lưu</h2>
          <p className="text-xs text-fw-muted leading-relaxed">
            Tải toàn bộ thực phẩm, nhật ký và số liệu thử nghiệm thành một tệp JSON.
          </p>
          <div className="fw-empty-zone rounded-lg py-2.5 px-4 text-center text-sm font-medium text-fw-green">
            Tải tệp sao lưu
          </div>
        </div>

        <div className="bg-fw-surface border border-fw-border rounded-2xl p-5 space-y-3">
          <h2 className="text-base font-semibold text-fw-ink">Khôi phục</h2>
          <p className="text-xs text-fw-muted leading-relaxed">
            Khôi phục sẽ thay thế toàn bộ dữ liệu hiện tại. Tệp không đúng cấu trúc sẽ bị từ chối.
          </p>
          <div className="fw-empty-zone rounded-lg py-2.5 px-4 text-center text-sm font-medium text-fw-muted">
            Chọn tệp sao lưu...
          </div>
        </div>
      </section>

      <section className="bg-fw-surface border border-fw-border rounded-2xl p-5 space-y-3">
        <div>
          <h2 className="text-base font-semibold text-fw-ink">Số liệu thử nghiệm</h2>
          <p className="text-xs text-fw-muted mt-0.5">
            Ứng dụng tự đếm trên thiết bị này, không gửi đi đâu. Số liệu nằm trong tệp sao lưu.
          </p>
        </div>

        <div className="divide-y divide-fw-border text-sm">
          {METRIC_LABELS.map((label) => (
            <div key={label} className="py-2.5 flex items-center justify-between gap-4">
              <span className="text-fw-muted">{label}</span>
              <span className="font-mono tabular-nums text-fw-muted">—</span>
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <EmptySlot
          title="Dữ liệu mẫu"
          description="Chỉ hiện khi ứng dụng còn trống; nút Nạp dữ liệu mẫu để làm quen."
          minHeight="min-h-[84px]"
        />
        <EmptySlot
          title="Đặt lại từ đầu"
          description="Xóa hết thực phẩm, ghi nhận, thực đơn, danh sách đi chợ, món nhà mình, gia đình và tên đăng nhập."
          minHeight="min-h-[84px]"
        />
      </section>
    </div>
  );
}
