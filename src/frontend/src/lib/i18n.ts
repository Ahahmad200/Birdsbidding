export type TranslationKey =
  | "dashboard"
  | "crops"
  | "livestock"
  | "inventory"
  | "tasks"
  | "finances"
  | "reports"
  | "settings"
  | "logout"
  | "login"
  | "register"
  | "welcome"
  | "welcomeBack"
  | "signInWithInternetIdentity"
  | "createAccount"
  | "name"
  | "email"
  | "farmLocation"
  | "role"
  | "admin"
  | "manager"
  | "worker"
  | "save"
  | "cancel"
  | "delete"
  | "edit"
  | "add"
  | "search"
  | "loading"
  | "noData"
  | "overview"
  | "totalCrops"
  | "activeLivestock"
  | "pendingTasks"
  | "lowStock"
  | "monthlyIncome"
  | "monthlyExpenses"
  | "netProfit"
  | "recentTasks"
  | "cropStatus"
  | "livestockInsights"
  | "financialSummary"
  | "tasksTodayLabel"
  | "darkMode"
  | "language"
  | "profileSettings"
  | "notifications"
  | "health"
  | "healthy"
  | "sick"
  | "recovering"
  | "deceased"
  | "pending"
  | "inProgress"
  | "completed"
  | "high"
  | "medium"
  | "low"
  | "income"
  | "expense"
  | "seeds"
  | "fertilizer"
  | "tools"
  | "equipment"
  | "other"
  | "seedling"
  | "vegetative"
  | "flowering"
  | "fruiting"
  | "mature"
  | "harvested"
  | "addCrop"
  | "addLivestock"
  | "addTask"
  | "addTransaction"
  | "addInventoryItem"
  | "viewAll"
  | "quantity"
  | "unit"
  | "category"
  | "dueDate"
  | "assignedTo"
  | "description"
  | "notes"
  | "plantDate"
  | "harvestDate"
  | "growthStage"
  | "yieldAmount"
  | "cropType"
  | "animalType"
  | "breed"
  | "age"
  | "weight"
  | "healthStatus"
  | "amount"
  | "transactionType"
  | "transactionDate"
  | "priority"
  | "status"
  | "actions"
  | "confirmDelete"
  | "areYouSure"
  | "noRecordsFound"
  | "farmWise"
  | "tagline"
  | "weatherWidget"
  | "temperature"
  | "humidity"
  | "wind"
  | "condition"
  | "registrationSuccess"
  | "alreadyHaveAccount"
  | "dontHaveAccount"
  | "continueWithII"
  | "selectRole"
  | "users"
  | "manageUsers"
  | "updateRole"
  | "profile"
  | "myProfile"
  | "editProfile"
  | "minimumThreshold"
  | "changeType"
  | "restock"
  | "usage"
  | "inventoryHistory"
  | "healthRecords"
  | "addHealthRecord"
  | "eventType"
  | "eventDate"
  | "vetNotes"
  | "nextVaccination"
  | "title"
  | "totalInventory"
  | "completedTasks"
  | "tasksToday";

type Translations = Record<TranslationKey, string>;

const en: Translations = {
  dashboard: "Dashboard",
  crops: "Crops",
  livestock: "Livestock",
  inventory: "Inventory",
  tasks: "Tasks",
  finances: "Finances",
  reports: "Reports",
  settings: "Settings",
  logout: "Logout",
  login: "Login",
  register: "Register",
  welcome: "Welcome to FarmWise",
  welcomeBack: "Welcome back",
  signInWithInternetIdentity: "Sign in with Internet Identity",
  createAccount: "Create Account",
  name: "Name",
  email: "Email",
  farmLocation: "Farm Location",
  role: "Role",
  admin: "Admin",
  manager: "Manager",
  worker: "Worker",
  save: "Save",
  cancel: "Cancel",
  delete: "Delete",
  edit: "Edit",
  add: "Add",
  search: "Search",
  loading: "Loading...",
  noData: "No data available",
  overview: "Overview",
  totalCrops: "Total Crops",
  activeLivestock: "Active Livestock",
  pendingTasks: "Pending Tasks",
  lowStock: "Low Stock Items",
  monthlyIncome: "Monthly Income",
  monthlyExpenses: "Monthly Expenses",
  netProfit: "Net Profit",
  recentTasks: "Recent Tasks",
  cropStatus: "Crop Status",
  livestockInsights: "Livestock Insights",
  financialSummary: "Financial Summary",
  tasksTodayLabel: "Tasks Today",
  darkMode: "Dark Mode",
  language: "Language",
  profileSettings: "Profile Settings",
  notifications: "Notifications",
  health: "Health",
  healthy: "Healthy",
  sick: "Sick",
  recovering: "Recovering",
  deceased: "Deceased",
  pending: "Pending",
  inProgress: "In Progress",
  completed: "Completed",
  high: "High",
  medium: "Medium",
  low: "Low",
  income: "Income",
  expense: "Expense",
  seeds: "Seeds",
  fertilizer: "Fertilizer",
  tools: "Tools",
  equipment: "Equipment",
  other: "Other",
  seedling: "Seedling",
  vegetative: "Vegetative",
  flowering: "Flowering",
  fruiting: "Fruiting",
  mature: "Mature",
  harvested: "Harvested",
  addCrop: "Add Crop",
  addLivestock: "Add Livestock",
  addTask: "Add Task",
  addTransaction: "Add Transaction",
  addInventoryItem: "Add Inventory Item",
  viewAll: "View All",
  quantity: "Quantity",
  unit: "Unit",
  category: "Category",
  dueDate: "Due Date",
  assignedTo: "Assigned To",
  description: "Description",
  notes: "Notes",
  plantDate: "Plant Date",
  harvestDate: "Expected Harvest Date",
  growthStage: "Growth Stage",
  yieldAmount: "Yield Amount",
  cropType: "Crop Type",
  animalType: "Animal Type",
  breed: "Breed",
  age: "Age (months)",
  weight: "Weight (kg)",
  healthStatus: "Health Status",
  amount: "Amount ($)",
  transactionType: "Transaction Type",
  transactionDate: "Transaction Date",
  priority: "Priority",
  status: "Status",
  actions: "Actions",
  confirmDelete: "Confirm Delete",
  areYouSure: "Are you sure you want to delete this item?",
  noRecordsFound: "No records found",
  farmWise: "FarmWise",
  tagline: "Your complete farm management solution",
  weatherWidget: "Current Weather",
  temperature: "Temperature",
  humidity: "Humidity",
  wind: "Wind Speed",
  condition: "Condition",
  registrationSuccess: "Registration successful!",
  alreadyHaveAccount: "Already have an account?",
  dontHaveAccount: "Don't have an account?",
  continueWithII: "Continue with Internet Identity",
  selectRole: "Select Role",
  users: "Users",
  manageUsers: "Manage Users",
  updateRole: "Update Role",
  profile: "Profile",
  myProfile: "My Profile",
  editProfile: "Edit Profile",
  minimumThreshold: "Minimum Threshold",
  changeType: "Change Type",
  restock: "Restock",
  usage: "Usage",
  inventoryHistory: "Inventory History",
  healthRecords: "Health Records",
  addHealthRecord: "Add Health Record",
  eventType: "Event Type",
  eventDate: "Event Date",
  vetNotes: "Vet Notes",
  nextVaccination: "Next Vaccination",
  title: "Title",
  totalInventory: "Total Inventory Items",
  completedTasks: "Completed Tasks",
  tasksToday: "Tasks Today",
};

const ha: Translations = {
  dashboard: "Allon Gudanarwa",
  crops: "Amfanin Gona",
  livestock: "Dabbobi",
  inventory: "Kayan Ajiya",
  tasks: "Ayyuka",
  finances: "Kuɗaɗe",
  reports: "Rahotanni",
  settings: "Saitunan",
  logout: "Fita",
  login: "Shiga",
  register: "Yi Rajista",
  welcome: "Barka da zuwa FarmWise",
  welcomeBack: "Barka da dawowa",
  signInWithInternetIdentity: "Shiga da Shaida ta Intanet",
  createAccount: "Ƙirƙiri Asusun",
  name: "Suna",
  email: "Imel",
  farmLocation: "Wurin Gona",
  role: "Matsayi",
  admin: "Administa",
  manager: "Manaja",
  worker: "Ma'aikaci",
  save: "Ajiye",
  cancel: "Soke",
  delete: "Share",
  edit: "Gyara",
  add: "Ƙara",
  search: "Nema",
  loading: "Ana lodi...",
  noData: "Babu bayani",
  overview: "Duba Duka",
  totalCrops: "Jimlar Amfanin Gona",
  activeLivestock: "Dabbobin da Suke Aiki",
  pendingTasks: "Ayyukan da ke Jira",
  lowStock: "Ƙarancin Kayan Ajiya",
  monthlyIncome: "Kuɗin Wata",
  monthlyExpenses: "Kashe Kuɗi na Wata",
  netProfit: "Riba Mai Tsabta",
  recentTasks: "Ayyukan Kwanan nan",
  cropStatus: "Yanayin Amfanin Gona",
  livestockInsights: "Bayanin Dabbobi",
  financialSummary: "Takaitaccen Kuɗaɗe",
  tasksTodayLabel: "Ayyukan Yau",
  darkMode: "Yanayin Duhu",
  language: "Harshe",
  profileSettings: "Saitunan Bayanin Kai",
  notifications: "Sanarwa",
  health: "Lafiya",
  healthy: "Mai Lafiya",
  sick: "Mai Rashin Lafiya",
  recovering: "Yana Murmurewa",
  deceased: "Ya Mutu",
  pending: "Jira",
  inProgress: "Ana Aiki",
  completed: "An Kammala",
  high: "Babba",
  medium: "Matsakaici",
  low: "Ƙarami",
  income: "Kuɗin Shiga",
  expense: "Kashe Kuɗi",
  seeds: "Iri",
  fertilizer: "Taki",
  tools: "Kayan Aiki",
  equipment: "Kayan Aiki na Inji",
  other: "Sauransu",
  seedling: "Shuki",
  vegetative: "Tsirowa",
  flowering: "Fure",
  fruiting: "Ɗanyi",
  mature: "Nuna",
  harvested: "An Girba",
  addCrop: "Ƙara Amfanin Gona",
  addLivestock: "Ƙara Dabba",
  addTask: "Ƙara Aiki",
  addTransaction: "Ƙara Ma'amala",
  addInventoryItem: "Ƙara Abu a Ajiya",
  viewAll: "Duba Duka",
  quantity: "Yawa",
  unit: "Naúrar Auna",
  category: "Rukuni",
  dueDate: "Ranar Kammala",
  assignedTo: "An Tura Wa",
  description: "Bayani",
  notes: "Rubutu",
  plantDate: "Ranar Shuka",
  harvestDate: "Ranar Girbi da ake Tsammani",
  growthStage: "Matakin Girma",
  yieldAmount: "Adadin Girbi",
  cropType: "Nau'in Amfanin Gona",
  animalType: "Nau'in Dabba",
  breed: "Jinsin Dabba",
  age: "Shekaru (watanni)",
  weight: "Nauyi (kg)",
  healthStatus: "Yanayin Lafiya",
  amount: "Adadi ($)",
  transactionType: "Nau'in Ma'amala",
  transactionDate: "Ranar Ma'amala",
  priority: "Fifiko",
  status: "Yanayi",
  actions: "Ayyuka",
  confirmDelete: "Tabbatar da Share",
  areYouSure: "Kana tabbata kana son share wannan?",
  noRecordsFound: "Ba a sami bayani ba",
  farmWise: "FarmWise",
  tagline: "Tsarin gudanar da gona mai cikakken aiki",
  weatherWidget: "Yanayin Yau",
  temperature: "Zafi",
  humidity: "Danshi",
  wind: "Ƙarfin Iska",
  condition: "Yanayi",
  registrationSuccess: "An yi rajistar da nasara!",
  alreadyHaveAccount: "Kuna da asusun?",
  dontHaveAccount: "Ba ku da asusun?",
  continueWithII: "Ci gaba da Shaida ta Intanet",
  selectRole: "Zaɓi Matsayi",
  users: "Masu Amfani",
  manageUsers: "Gudanar da Masu Amfani",
  updateRole: "Sabunta Matsayi",
  profile: "Bayanin Kai",
  myProfile: "Bayanin Kaina",
  editProfile: "Gyara Bayani",
  minimumThreshold: "Ƙarancin Da Aka Kafa",
  changeType: "Nau'in Canjin",
  restock: "Cika Stock",
  usage: "Amfani",
  inventoryHistory: "Tarihin Ajiya",
  healthRecords: "Tarihin Lafiya",
  addHealthRecord: "Ƙara Bayanan Lafiya",
  eventType: "Nau'in Abin da Ya Faru",
  eventDate: "Ranar Abin da Ya Faru",
  vetNotes: "Rubutun Likitan Dabbobi",
  nextVaccination: "Allurar Riga-kafi Mai Zuwa",
  title: "Taken",
  totalInventory: "Jimlar Kayan Ajiya",
  completedTasks: "Ayyukan da Aka Kammala",
  tasksToday: "Ayyukan Yau",
};

export const translations: Record<Language, Translations> = { en, ha };

export type Language = "en" | "ha";
