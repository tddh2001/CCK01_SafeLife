import type {
  AppRoute,
  DiscardReason,
  DishCategory,
  FoodReminderStatus,
  FridgeCompartment,
  MainIngredientGroup,
} from '../types/foodwise';

export interface NavItemConfig {
  id: AppRoute;
  label: string;
  showOnDesktop: boolean;
  showOnMobileBar: boolean;
  description?: string;
}

export const DESKTOP_NAV_ITEMS: NavItemConfig[] = [
  { id: 'dashboard', label: 'Tổng quan', showOnDesktop: true, showOnMobileBar: true },
  { id: 'recipes', label: 'Món ăn', showOnDesktop: true, showOnMobileBar: true },
  { id: 'meal-plan', label: 'Thực đơn', showOnDesktop: true, showOnMobileBar: true },
  { id: 'shopping', label: 'Đi chợ', showOnDesktop: true, showOnMobileBar: true },
  {
    id: 'fridge',
    label: 'Tủ lạnh',
    showOnDesktop: true,
    showOnMobileBar: false,
    description: 'Đồ đang có trong tủ, cất thêm, ghi dùng hoặc bỏ đi',
  },
  {
    id: 'family',
    label: 'Gia đình',
    showOnDesktop: true,
    showOnMobileBar: false,
    description: 'Thành viên, khẩu vị và dị ứng của từng người',
  },
  {
    id: 'data',
    label: 'Dữ liệu',
    showOnDesktop: true,
    showOnMobileBar: false,
    description: 'Sao lưu, khôi phục, dữ liệu mẫu',
  },
];

export const MORE_MENU_ITEMS: NavItemConfig[] = DESKTOP_NAV_ITEMS.filter(
  (item) => !item.showOnMobileBar,
);

export const FOOD_GROUPS: string[] = [
  'Rau củ',
  'Thịt',
  'Cá & Hải sản',
  'Trứng & Đậu',
  'Sữa & Chế phẩm',
  'Trái cây',
  'Dùng ngay',
  'Đồ uống',
  'Khác',
];

export const COMPARTMENT_LABELS: Record<FridgeCompartment, string> = {
  chiller: 'Ngăn mát',
  freezer: 'Ngăn đông',
  door: 'Cửa tủ',
};

export const DISCARD_REASON_LABELS: Record<DiscardReason, string> = {
  spoiled: 'Hư hỏng',
  'past-date': 'Quá ngày ưu tiên',
  'bought-too-much': 'Mua quá nhiều',
  'no-longer-needed': 'Không còn nhu cầu',
  other: 'Lý do khác',
};

export const REMINDER_STATUS_RULES: Array<{
  id: FoodReminderStatus;
  label: string;
  rule: string;
}> = [
  { id: 'overdue', label: 'Đã quá ngày ưu tiên', rule: 'Đã qua hạn bạn nhập' },
  { id: 'due-today', label: 'Hết hạn hôm nay', rule: 'Hạn là hôm nay' },
  { id: 'use-soon', label: 'Cần sử dụng sớm', rule: 'Còn 1–2 ngày' },
  { id: 'approaching', label: 'Sắp đến hạn', rule: 'Còn 3–5 ngày' },
  { id: 'plenty-of-time', label: 'Còn thời gian', rule: 'Còn hơn 5 ngày' },
  { id: 'untracked', label: 'Không theo dõi ngày', rule: 'Không nhập hạn' },
];

export const MAIN_INGREDIENT_GROUPS: Array<{
  id: MainIngredientGroup;
  label: string;
}> = [
  { id: 'chicken', label: 'Gà' },
  { id: 'pork', label: 'Heo' },
  { id: 'beef', label: 'Bò' },
  { id: 'fish', label: 'Cá' },
  { id: 'seafood', label: 'Tôm & hải sản' },
  { id: 'egg', label: 'Trứng' },
  { id: 'tofu-mushroom', label: 'Đậu phụ & nấm' },
  { id: 'meatless', label: 'Không thịt, cá' },
];

export const DISH_CATEGORY_LABELS: Array<{
  id: DishCategory;
  label: string;
}> = [
  { id: 'savory', label: 'Món mặn' },
  { id: 'vegetable', label: 'Món rau' },
  { id: 'soup', label: 'Món canh' },
];

export const REPORT_RANGE_OPTIONS: string[] = [
  '7 ngày',
  '30 ngày',
  'Tháng này',
  'Tự chọn',
];
