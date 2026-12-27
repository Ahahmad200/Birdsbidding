import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useActor } from "../lib/backend";
import type {
  AddCropInput,
  AddInventoryItemInput,
  AddLivestockInput,
  AddTaskInput,
  AddTransactionInput,
  CropView,
  DashboardStats,
  FinancialSummary,
  InventoryItemView,
  LivestockView,
  PeriodFilter,
  TaskView,
  TransactionView,
  UserProfileView,
  WeatherData,
} from "../types";
import type { TaskStatus } from "../types";

// ─── Dashboard ────────────────────────────────────────────────────────────────

export function useDashboardStats() {
  const { actor, isFetching } = useActor();
  return useQuery<DashboardStats>({
    queryKey: ["dashboardStats"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.getDashboardStats();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useWeather(location: string) {
  const { actor, isFetching } = useActor();
  return useQuery<WeatherData>({
    queryKey: ["weather", location],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.getWeather(location);
    },
    enabled: !!actor && !isFetching && !!location,
    staleTime: 300_000,
  });
}

// ─── Crops ────────────────────────────────────────────────────────────────────

export function useCrops() {
  const { actor, isFetching } = useActor();
  return useQuery<CropView[]>({
    queryKey: ["crops"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listCrops();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddCrop() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: AddCropInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addCrop(input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["crops"] });
      qc.invalidateQueries({ queryKey: ["dashboardStats"] });
    },
  });
}

export function useDeleteCrop() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteCrop(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["crops"] });
      qc.invalidateQueries({ queryKey: ["dashboardStats"] });
    },
  });
}

// ─── Livestock ────────────────────────────────────────────────────────────────

export function useLivestock() {
  const { actor, isFetching } = useActor();
  return useQuery<LivestockView[]>({
    queryKey: ["livestock"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listLivestock();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddLivestock() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: AddLivestockInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addLivestock(input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["livestock"] });
      qc.invalidateQueries({ queryKey: ["dashboardStats"] });
    },
  });
}

export function useDeleteLivestock() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteLivestock(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["livestock"] });
      qc.invalidateQueries({ queryKey: ["dashboardStats"] });
    },
  });
}

// ─── Inventory ────────────────────────────────────────────────────────────────

export function useInventoryItems() {
  const { actor, isFetching } = useActor();
  return useQuery<InventoryItemView[]>({
    queryKey: ["inventory"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listInventoryItems();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useLowStockItems() {
  const { actor, isFetching } = useActor();
  return useQuery<InventoryItemView[]>({
    queryKey: ["lowStock"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLowStockItems();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddInventoryItem() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: AddInventoryItemInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addInventoryItem(input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["inventory"] });
      qc.invalidateQueries({ queryKey: ["dashboardStats"] });
    },
  });
}

export function useDeleteInventoryItem() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteInventoryItem(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["inventory"] });
    },
  });
}

// ─── Tasks ────────────────────────────────────────────────────────────────────

export function useTasks() {
  const { actor, isFetching } = useActor();
  return useQuery<TaskView[]>({
    queryKey: ["tasks"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listTasks();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMyTasks() {
  const { actor, isFetching } = useActor();
  return useQuery<TaskView[]>({
    queryKey: ["myTasks"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMyTasks();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddTask() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: AddTaskInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addTask(input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["tasks"] });
      qc.invalidateQueries({ queryKey: ["dashboardStats"] });
    },
  });
}

export function useUpdateTaskStatus() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, status }: { id: bigint; status: TaskStatus }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateTaskStatus(id, status);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["tasks"] });
      qc.invalidateQueries({ queryKey: ["myTasks"] });
      qc.invalidateQueries({ queryKey: ["dashboardStats"] });
    },
  });
}

export function useDeleteTask() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteTask(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["tasks"] });
      qc.invalidateQueries({ queryKey: ["dashboardStats"] });
    },
  });
}

// ─── Transactions ─────────────────────────────────────────────────────────────

export function useTransactions() {
  const { actor, isFetching } = useActor();
  return useQuery<TransactionView[]>({
    queryKey: ["transactions"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listTransactions();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useFinancialSummary(period: PeriodFilter) {
  const { actor, isFetching } = useActor();
  return useQuery<FinancialSummary>({
    queryKey: [
      "financialSummary",
      period.fromDate.toString(),
      period.toDate.toString(),
    ],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.getFinancialSummary(period);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddTransaction() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: AddTransactionInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addTransaction(input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["transactions"] });
      qc.invalidateQueries({ queryKey: ["financialSummary"] });
      qc.invalidateQueries({ queryKey: ["dashboardStats"] });
    },
  });
}

export function useDeleteTransaction() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteTransaction(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["transactions"] });
      qc.invalidateQueries({ queryKey: ["financialSummary"] });
    },
  });
}

// ─── Users ────────────────────────────────────────────────────────────────────

export function useUsers() {
  const { actor, isFetching } = useActor();
  return useQuery<UserProfileView[]>({
    queryKey: ["users"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listUsers();
    },
    enabled: !!actor && !isFetching,
  });
}
