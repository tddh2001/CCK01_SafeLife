import { BrandMark } from '../components/layout/BrandMark';
import { EmptySlot } from '../components/layout/EmptySlot';
import type { AppRoute } from '../types/foodwise';

interface WelcomePageProps {
  onNavigate: (route: AppRoute) => void;
}

export function WelcomePage({ onNavigate }: WelcomePageProps) {
  return (
    <div className="w-full max-w-md space-y-6 text-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-14 w-14 rounded-2xl bg-fw-surface border border-fw-border flex items-center justify-center">
          <BrandMark size="lg" showText={false} />
        </div>
        <div className="space-y-1.5">
          <p className="text-sm font-semibold text-fw-ink">FoodWise</p>
          <h1 className="text-2xl font-bold text-fw-ink">Chào mừng đến với FoodWise</h1>
          <p className="text-sm text-fw-muted leading-relaxed">
            Ghi lại đồ ăn trong tủ lạnh, biết món nào cần dùng trước, lên thực đơn, đi chợ và xem
            gia đình đã bỏ đi bao nhiêu.
          </p>
        </div>
      </div>

      <section className="space-y-2.5">
        <button
          type="button"
          onClick={() => onNavigate('fridge')}
          className="w-full py-2.5 px-4 rounded-lg bg-fw-green text-white text-sm font-medium hover:bg-fw-green-hover transition-colors whitespace-nowrap cursor-pointer"
        >
          Cất món đầu tiên vào tủ
        </button>
        <EmptySlot
          title="Dùng thử với dữ liệu mẫu"
          description="Sẽ nạp sẵn dữ liệu mẫu để làm quen."
          minHeight="min-h-[60px]"
          className="p-3.5 text-center"
        />
        <EmptySlot
          title="Khôi phục từ tệp sao lưu"
          description="Sẽ lấy lại dữ liệu từ tệp JSON đã tải trước đó."
          minHeight="min-h-[60px]"
          className="p-3.5 text-center"
        />
      </section>

      <div className="space-y-2 text-left text-xs text-fw-muted">
        <div className="bg-fw-surface border border-fw-border rounded-xl px-4 py-3">
          Dữ liệu chỉ lưu trên thiết bị này. Hãy sao lưu thường xuyên.
        </div>
        <div className="bg-fw-surface border border-fw-border rounded-xl px-4 py-3">
          Ngày bạn nhập chỉ để nhắc việc. FoodWise không đánh giá thực phẩm còn dùng được hay không.
        </div>
      </div>
    </div>
  );
}
