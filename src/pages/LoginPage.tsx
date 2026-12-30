import { BrandMark } from '../components/layout/BrandMark';
import { EmptySlot } from '../components/layout/EmptySlot';
import type { AppRoute } from '../types/foodwise';

interface LoginPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function LoginPage({ onNavigate }: LoginPageProps) {
  return (
    <div className="w-full max-w-md space-y-5 text-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-14 w-14 rounded-2xl bg-fw-surface border border-fw-border flex items-center justify-center">
          <BrandMark size="lg" showText={false} />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-semibold text-fw-ink">FoodWise</p>
          <h1 className="text-2xl font-bold text-fw-ink">Chào bạn!</h1>
          <p className="text-sm text-fw-muted">Cho FoodWise biết tên của bạn để bắt đầu.</p>
        </div>
      </div>

      <section className="bg-fw-surface border border-fw-border rounded-2xl p-6 text-left space-y-4">
        <EmptySlot
          title="Ô nhập Tên của bạn (tối đa 30 ký tự)"
          description="Vùng này sẽ chứa biểu mẫu nhập tên không cần mật khẩu và nút Vào FoodWise."
          minHeight="min-h-[96px]"
        />
        <button
          type="button"
          onClick={() => onNavigate('welcome')}
          className="w-full py-2.5 px-4 rounded-lg bg-fw-green text-white text-sm font-medium hover:bg-fw-green-hover transition-colors whitespace-nowrap cursor-pointer"
        >
          Vào FoodWise (xem màn Chào mừng)
        </button>
      </section>

      <div className="bg-fw-surface border border-fw-border rounded-xl p-4 text-left text-xs text-fw-muted">
        Tên chỉ lưu trên máy này, không cần mật khẩu và không gửi đi đâu.
      </div>
    </div>
  );
}
