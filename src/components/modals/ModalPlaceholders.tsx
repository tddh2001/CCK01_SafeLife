/**
 * Danh sách khung props cho các hộp thoại sẽ triển khai sau theo PDF:
 * - Thêm / Sửa thực phẩm (Hình 6)
 * - Ghi nhận đã dùng (Hình 8)
 * - Ghi nhận bỏ đi (Hình 9)
 * - Ngưỡng nhắc việc là gì? (Trang 7)
 * - Thêm món riêng / Thêm thành viên gia đình
 */

export interface AddEditFoodModalProps {
  open: boolean;
  onClose: () => void;
}

export interface ConsumeFoodModalProps {
  open: boolean;
  foodId: string | null;
  onClose: () => void;
}

export interface DiscardFoodModalProps {
  open: boolean;
  foodId: string | null;
  onClose: () => void;
}

export interface ReminderThresholdsModalProps {
  open: boolean;
  onClose: () => void;
}

export interface AddRecipeModalProps {
  open: boolean;
  onClose: () => void;
}

export interface AddFamilyMemberModalProps {
  open: boolean;
  onClose: () => void;
}
