export type {
  UserProfileView,
  CropView,
  LivestockView,
  InventoryItemView,
  TaskView,
  TransactionView,
  FinancialSummary,
  DashboardStats,
  WeatherData,
  HealthRecord,
  InventoryHistory,
  AddCropInput,
  UpdateCropInput,
  AddLivestockInput,
  UpdateLivestockInput,
  AddInventoryItemInput,
  UpdateInventoryItemInput,
  AddTaskInput,
  UpdateTaskInput,
  AddTransactionInput,
  UpdateTransactionInput,
  AddHealthRecordInput,
  RecordInventoryChangeInput,
  RegisterUserInput,
  UpdateProfileInput,
  PeriodFilter,
  UserId,
} from "../backend";

export {
  Role,
  TaskStatus,
  Priority,
  GrowthStage,
  HealthStatus,
  ItemCategory,
  ChangeType,
  TransactionType,
} from "../backend";

export type NavSection =
  | "dashboard"
  | "crops"
  | "livestock"
  | "inventory"
  | "tasks"
  | "finances"
  | "reports"
  | "settings";

export type Language = "en" | "ha";

export type Theme = "light" | "dark";

export interface AuthState {
  isAuthenticated: boolean;
  profile: import("../backend").UserProfileView | null;
  isLoading: boolean;
}
