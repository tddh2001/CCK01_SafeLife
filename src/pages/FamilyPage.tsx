import { EmptySlot } from '../components/layout/EmptySlot';

export function FamilyPage() {
  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-fw-ink">Gia đình</h1>
          <p className="text-sm text-fw-muted mt-1">
            Thêm từng người trong nhà để tính lượng nguyên liệu và tránh món có người không ăn được.
            Chưa có ai thì tính cho 4 người.
          </p>
        </div>
      </header>

      <section className="bg-fw-surface border border-fw-border rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-base font-semibold text-fw-ink">Thành viên</h2>
          <span className="px-4 py-2 rounded-lg bg-fw-green text-white text-sm font-medium whitespace-nowrap shrink-0">
            + Thêm thành viên (khung)
          </span>
        </div>

        <EmptySlot
          title="Chưa có thành viên nào"
          description="Vùng này sẽ hiển thị danh sách thành viên cùng khẩu vị, nguyên liệu không ăn được và dị ứng."
          minHeight="min-h-[120px]"
        />

        <div className="bg-fw-surface-muted border border-fw-border rounded-xl p-4 text-xs text-fw-muted leading-relaxed">
          Chỉ lưu tên gọi và các ô bạn tích, ngay trên máy này. FoodWise chỉ giúp tránh món khi lên
          thực đơn, không thay lời khuyên của bác sĩ. Luôn kiểm tra nguyên liệu khi nấu cho người bị
          dị ứng.
        </div>
      </section>
    </div>
  );
}
