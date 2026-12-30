import { EmptySlot } from '../components/layout/EmptySlot';
import type { AppRoute } from '../types/foodwise';

interface CookFromFridgePageProps {
  onNavigate: (route: AppRoute) => void;
}

export function CookFromFridgePage({ onNavigate }: CookFromFridgePageProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 text-sm">
        <button
          type="button"
          onClick={() => onNavigate('fridge')}
          className="text-fw-green hover:underline cursor-pointer"
        >
          ← Tủ lạnh
        </button>
        <span className="text-fw-muted" aria-hidden="true">
          ·
        </span>
        <button
          type="button"
          onClick={() => onNavigate('recipes')}
          className="text-fw-green hover:underline cursor-pointer"
        >
          Món ăn
        </button>
      </div>

      <header>
        <h1 className="text-2xl sm:text-3xl font-bold text-fw-ink">Tạo món từ tủ lạnh</h1>
        <p className="text-sm text-fw-muted mt-1">
          Vùng hiển thị số nguyên liệu đang được chọn
        </p>
      </header>

      <section className="bg-fw-surface border border-fw-border rounded-2xl p-5 space-y-3">
        <h2 className="text-base font-semibold text-fw-ink">Dùng những nguyên liệu nào?</h2>
        <EmptySlot
          title="Danh sách nguyên liệu từ tủ lạnh (rỗng)"
          description="Sẽ hiển thị các thẻ nguyên liệu có thể chạm để bỏ chọn hoặc chọn lại. Đồ nên dùng sớm sẽ đứng đầu."
          minHeight="min-h-[96px]"
        />
        <p className="text-xs text-fw-muted">
          Chạm để bỏ hoặc chọn lại. Đồ nên dùng sớm đứng đầu và được ưu tiên. Gia vị coi như nhà đã có.
        </p>
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-base font-semibold text-fw-ink">Món nấu được</h2>
          <span className="text-xs text-fw-muted">Thêm vào hôm nay</span>
        </div>
        <EmptySlot
          title="Danh sách món gợi ý (rỗng)"
          description="Mỗi thẻ món sẽ hiển thị loại món, nguyên liệu dùng từ tủ, phần cần mua thêm và nút Thêm vào hôm nay."
          minHeight="min-h-[180px]"
        />
      </section>
    </div>
  );
}
