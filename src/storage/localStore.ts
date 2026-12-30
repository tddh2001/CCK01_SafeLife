import type { FoodWiseStoreState } from '../types/foodwise';

/**
 * Khung rỗng cho tầng lưu trữ cục bộ (localStorage trên trình duyệt).
 * Chưa cài đặt đọc/ghi dữ liệu hay sao lưu JSON.
 */

export const STORAGE_KEY = 'foodwise_local_state_v1';

export function createEmptyState(): FoodWiseStoreState {
  return {
    userName: null,
    foodItems: [],
    logs: [],
    recipes: [],
    weeklyPlans: [],
    shoppingItems: [],
    familyMembers: [],
    metrics: {
      itemsEntered: 0,
      alertsViewed: 0,
      consumedLogs: 0,
      discardedLogs: 0,
    },
  };
}

export function loadStore(): FoodWiseStoreState {
  return createEmptyState();
}

export function saveStore(_state: FoodWiseStoreState): void {
  // Sẽ triển khai lưu vào localStorage ở bước code chức năng
}

export function exportBackupJson(_state: FoodWiseStoreState): void {
  // Sẽ triển khai xuất tệp JSON sao lưu
}

export function importBackupJson(_raw: string): FoodWiseStoreState | null {
  // Sẽ triển khai kiểm tra cấu trúc và khôi phục dữ liệu
  return null;
}

export function resetAllData(): FoodWiseStoreState {
  return createEmptyState();
}
