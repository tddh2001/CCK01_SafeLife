/**
 * Các kiểu dữ liệu cấu trúc của FoodWise dựa trên tài liệu hướng dẫn.
 * Chưa gắn dữ liệu mẫu hay logic xử lý.
 */

export type AppRoute =
  | 'dashboard'
  | 'recipes'
  | 'cook-from-fridge'
  | 'meal-plan'
  | 'shopping'
  | 'fridge'
  | 'food-detail'
  | 'family'
  | 'data'
  | 'more'
  | 'login'
  | 'welcome';

export type FoodReminderStatus =
  | 'overdue'
  | 'due-today'
  | 'use-soon'
  | 'approaching'
  | 'plenty-of-time'
  | 'untracked';

export type FridgeCompartment = 'chiller' | 'freezer' | 'door';

export type DiscardReason =
  | 'spoiled'
  | 'past-date'
  | 'bought-too-much'
  | 'no-longer-needed'
  | 'other';

export type DishCategory = 'savory' | 'vegetable' | 'soup';

export type MainIngredientGroup =
  | 'chicken'
  | 'pork'
  | 'beef'
  | 'fish'
  | 'seafood'
  | 'egg'
  | 'tofu-mushroom'
  | 'meatless';

export interface FoodItem {
  id: string;
  name: string;
  group: string;
  quantity: number;
  unit: string;
  expiryDate?: string;
  purchasedDate?: string;
  compartment?: FridgeCompartment;
  note?: string;
  updatedAt: string;
}

export interface UsageLogEntry {
  id: string;
  foodItemId: string;
  foodName: string;
  group: string;
  action: 'consumed' | 'discarded';
  quantity: number;
  unit: string;
  reason?: DiscardReason;
  loggedDate: string;
}

export interface Recipe {
  id: string;
  name: string;
  category: DishCategory;
  mainIngredient: MainIngredientGroup;
  ingredients: Array<{
    name: string;
    quantity?: number;
    unit?: string;
    isSeasoning?: boolean;
  }>;
  isCustom?: boolean;
}

export interface DailyMealPlan {
  date: string;
  dishIds: string[];
}

export interface WeeklyMealPlan {
  weekStart: string;
  days: DailyMealPlan[];
}

export interface ShoppingItem {
  id: string;
  name: string;
  group: string;
  quantity: number;
  unit: string;
  sourceDishes: string[];
  checked: boolean;
}

export interface FamilyMember {
  id: string;
  name: string;
  restrictedIngredients: string[];
  allergies: string[];
}

export interface TrialMetrics {
  itemsEntered: number;
  alertsViewed: number;
  consumedLogs: number;
  discardedLogs: number;
}

export interface FoodWiseStoreState {
  userName: string | null;
  foodItems: FoodItem[];
  logs: UsageLogEntry[];
  recipes: Recipe[];
  weeklyPlans: WeeklyMealPlan[];
  shoppingItems: ShoppingItem[];
  familyMembers: FamilyMember[];
  metrics: TrialMetrics;
}
