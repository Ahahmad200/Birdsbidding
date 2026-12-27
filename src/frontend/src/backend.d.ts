import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface InventoryHistory {
    id: bigint;
    itemId: bigint;
    changeType: ChangeType;
    recordedAt: Timestamp;
    recordedBy: UserId;
    notes: string;
    changeAmount: number;
}
export interface InventoryItemView {
    id: bigint;
    name: string;
    createdAt: Timestamp;
    unit: string;
    updatedAt: Timestamp;
    notes: string;
    quantity: number;
    category: ItemCategory;
    minimumThreshold: number;
}
export interface TransactionView {
    id: bigint;
    transactionDate: Timestamp;
    transactionType: TransactionType;
    createdAt: Timestamp;
    description: string;
    recordedBy: UserId;
    category: string;
    amount: number;
}
export interface LivestockView {
    id: bigint;
    age: number;
    weight: number;
    createdAt: Timestamp;
    createdBy: UserId;
    healthStatus: HealthStatus;
    notes: string;
    breed: string;
    animalType: string;
}
export interface RecordInventoryChangeInput {
    itemId: bigint;
    changeType: ChangeType;
    notes: string;
    changeAmount: number;
}
export interface CropView {
    id: bigint;
    growthStage: GrowthStage;
    actualHarvestDate?: Timestamp;
    plantDate: Timestamp;
    expectedHarvestDate: Timestamp;
    name: string;
    createdAt: Timestamp;
    createdBy: UserId;
    yieldAmount?: number;
    quantityPlanted: number;
    notes: string;
    cropType: string;
}
export interface UpdateLivestockInput {
    age: number;
    weight: number;
    healthStatus: HealthStatus;
    notes: string;
    breed: string;
    animalType: string;
}
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export interface AddTransactionInput {
    transactionDate: Timestamp;
    transactionType: TransactionType;
    description: string;
    category: string;
    amount: number;
}
export interface AddLivestockInput {
    age: number;
    weight: number;
    healthStatus: HealthStatus;
    notes: string;
    breed: string;
    animalType: string;
}
export interface AddInventoryItemInput {
    name: string;
    unit: string;
    notes: string;
    quantity: number;
    category: ItemCategory;
    minimumThreshold: number;
}
export interface UpdateCropInput {
    growthStage: GrowthStage;
    actualHarvestDate?: Timestamp;
    plantDate: Timestamp;
    expectedHarvestDate: Timestamp;
    name: string;
    yieldAmount?: number;
    quantityPlanted: number;
    notes: string;
    cropType: string;
}
export interface UpdateTaskInput {
    title: string;
    assignedTo: UserId;
    dueDate: Timestamp;
    description: string;
    notes: string;
    priority: Priority;
}
export interface FinancialSummary {
    totalIncome: number;
    totalExpenses: number;
    netProfit: number;
}
export interface AddTaskInput {
    title: string;
    assignedTo: UserId;
    dueDate: Timestamp;
    description: string;
    notes: string;
    priority: Priority;
}
export interface UpdateTransactionInput {
    transactionDate: Timestamp;
    transactionType: TransactionType;
    description: string;
    category: string;
    amount: number;
}
export interface WeatherData {
    rawJson: string;
    alerts: Array<string>;
    temperature: number;
    description: string;
    windSpeed: number;
    humidity: number;
    location: string;
    condition: string;
}
export interface HealthRecord {
    id: bigint;
    livestockId: bigint;
    createdAt: Timestamp;
    vetNotes: string;
    description: string;
    nextVaccinationDate?: Timestamp;
    eventDate: Timestamp;
    eventType: string;
}
export interface DashboardStats {
    completedTasks: bigint;
    lowStockCount: bigint;
    totalCrops: bigint;
    activeLivestock: bigint;
    pendingTasks: bigint;
    totalInventoryItems: bigint;
    monthlyExpenses: number;
    netProfit: number;
    monthlyIncome: number;
}
export interface http_header {
    value: string;
    name: string;
}
export interface UpdateInventoryItemInput {
    name: string;
    unit: string;
    notes: string;
    quantity: number;
    category: ItemCategory;
    minimumThreshold: number;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export type UserId = Principal;
export interface RegisterUserInput {
    farmLocation: string;
    name: string;
    role: Role;
    email: string;
}
export interface UpdateProfileInput {
    farmLocation: string;
    name: string;
    email: string;
}
export interface TaskView {
    id: bigint;
    status: TaskStatus;
    title: string;
    assignedBy: UserId;
    assignedTo: UserId;
    createdAt: Timestamp;
    dueDate: Timestamp;
    description: string;
    updatedAt: Timestamp;
    notes: string;
    priority: Priority;
}
export interface AddHealthRecordInput {
    livestockId: bigint;
    vetNotes: string;
    description: string;
    nextVaccinationDate?: Timestamp;
    eventDate: Timestamp;
    eventType: string;
}
export interface AddCropInput {
    growthStage: GrowthStage;
    plantDate: Timestamp;
    expectedHarvestDate: Timestamp;
    name: string;
    quantityPlanted: number;
    notes: string;
    cropType: string;
}
export interface UserProfileView {
    id: UserId;
    farmLocation: string;
    name: string;
    createdAt: Timestamp;
    role: Role;
    email: string;
}
export interface PeriodFilter {
    toDate: Timestamp;
    fromDate: Timestamp;
}
export enum ChangeType {
    Restock = "Restock",
    Usage = "Usage"
}
export enum GrowthStage {
    Harvested = "Harvested",
    Seedling = "Seedling",
    Fruiting = "Fruiting",
    Vegetative = "Vegetative",
    Flowering = "Flowering",
    Mature = "Mature"
}
export enum HealthStatus {
    Healthy = "Healthy",
    Sick = "Sick",
    Deceased = "Deceased",
    Recovering = "Recovering"
}
export enum ItemCategory {
    Seeds = "Seeds",
    Fertilizer = "Fertilizer",
    Tools = "Tools",
    Other = "Other",
    Equipment = "Equipment"
}
export enum Priority {
    Low = "Low",
    High = "High",
    Medium = "Medium"
}
export enum Role {
    Admin = "Admin",
    Manager = "Manager",
    Worker = "Worker"
}
export enum TaskStatus {
    InProgress = "InProgress",
    Completed = "Completed",
    Pending = "Pending"
}
export enum TransactionType {
    Income = "Income",
    Expense = "Expense"
}
export interface backendInterface {
    addCrop(input: AddCropInput): Promise<CropView>;
    addHealthRecord(input: AddHealthRecordInput): Promise<HealthRecord>;
    addInventoryItem(input: AddInventoryItemInput): Promise<InventoryItemView>;
    addLivestock(input: AddLivestockInput): Promise<LivestockView>;
    addTask(input: AddTaskInput): Promise<TaskView>;
    addTransaction(input: AddTransactionInput): Promise<TransactionView>;
    adminUpdateUserRole(targetId: UserId, newRole: Role): Promise<UserProfileView | null>;
    deleteCrop(id: bigint): Promise<boolean>;
    deleteInventoryItem(id: bigint): Promise<boolean>;
    deleteLivestock(id: bigint): Promise<boolean>;
    deleteTask(id: bigint): Promise<boolean>;
    deleteTransaction(id: bigint): Promise<boolean>;
    getCrop(id: bigint): Promise<CropView | null>;
    getDashboardStats(): Promise<DashboardStats>;
    getFinancialSummary(period: PeriodFilter): Promise<FinancialSummary>;
    getInventoryItem(id: bigint): Promise<InventoryItemView | null>;
    getLivestock(id: bigint): Promise<LivestockView | null>;
    getLowStockItems(): Promise<Array<InventoryItemView>>;
    getMyProfile(): Promise<UserProfileView | null>;
    getTask(id: bigint): Promise<TaskView | null>;
    getTransaction(id: bigint): Promise<TransactionView | null>;
    getWeather(location: string): Promise<WeatherData>;
    listCrops(): Promise<Array<CropView>>;
    listHealthRecords(livestockId: bigint): Promise<Array<HealthRecord>>;
    listInventoryHistory(itemId: bigint): Promise<Array<InventoryHistory>>;
    listInventoryItems(): Promise<Array<InventoryItemView>>;
    listLivestock(): Promise<Array<LivestockView>>;
    listMyTasks(): Promise<Array<TaskView>>;
    listTasks(): Promise<Array<TaskView>>;
    listTasksByAssignee(assignee: UserId): Promise<Array<TaskView>>;
    listTransactions(): Promise<Array<TransactionView>>;
    listUsers(): Promise<Array<UserProfileView>>;
    recordInventoryChange(input: RecordInventoryChangeInput): Promise<InventoryHistory>;
    registerUser(input: RegisterUserInput): Promise<UserProfileView>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
    updateCrop(id: bigint, input: UpdateCropInput): Promise<CropView | null>;
    updateInventoryItem(id: bigint, input: UpdateInventoryItemInput): Promise<InventoryItemView | null>;
    updateLivestock(id: bigint, input: UpdateLivestockInput): Promise<LivestockView | null>;
    updateMyProfile(input: UpdateProfileInput): Promise<UserProfileView | null>;
    updateTask(id: bigint, input: UpdateTaskInput): Promise<TaskView | null>;
    updateTaskStatus(id: bigint, newStatus: TaskStatus): Promise<TaskView | null>;
    updateTransaction(id: bigint, input: UpdateTransactionInput): Promise<TransactionView | null>;
}
