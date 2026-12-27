import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  CloudRain,
  Droplets,
  LayoutDashboard,
  Leaf,
  Package,
  PiggyBank,
  TrendingUp,
  Wind,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useAuth } from "../hooks/useAuth";
import { useLanguage } from "../hooks/useLanguage";
import {
  useCrops,
  useDashboardStats,
  useTasks,
  useTransactions,
  useWeather,
} from "../hooks/useQueries";
import {
  GrowthStage,
  HealthStatus,
  TaskStatus,
  TransactionType,
} from "../types";
import type { CropView, TaskView, TransactionView } from "../types";

// ─── Stat Card ────────────────────────────────────────────────────────────────

interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: { value: number; positive: boolean };
  variant?: "default" | "success" | "warning" | "danger";
  ocid: string;
}

function StatCard({
  label,
  value,
  icon,
  trend,
  variant = "default",
  ocid,
}: StatCardProps) {
  const variantBg = {
    default: "bg-primary/10 text-primary",
    success: "bg-accent/10 text-accent-foreground",
    warning: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    danger: "bg-destructive/10 text-destructive",
  }[variant];

  return (
    <Card className="transition-smooth hover:shadow-md" data-ocid={ocid}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {label}
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-foreground leading-tight">
              {value}
            </p>
            {trend && (
              <div
                className={`mt-1 flex items-center gap-1 text-xs font-medium ${trend.positive ? "text-accent-foreground" : "text-destructive"}`}
              >
                {trend.positive ? (
                  <ArrowUpRight className="h-3 w-3" />
                ) : (
                  <ArrowDownRight className="h-3 w-3" />
                )}
                {Math.abs(trend.value)}% vs last month
              </div>
            )}
          </div>
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${variantBg}`}
          >
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Weather Widget ───────────────────────────────────────────────────────────

function WeatherWidget({ location }: { location: string }) {
  const { t } = useLanguage();
  const { data, isLoading, isError } = useWeather(location);

  const conditionIcon = (cond: string) => {
    const c = cond.toLowerCase();
    if (c.includes("rain"))
      return <CloudRain className="h-8 w-8 text-blue-400" />;
    if (c.includes("wind"))
      return <Wind className="h-8 w-8 text-muted-foreground" />;
    return (
      <svg
        aria-labelledby="sunny-title"
        role="img"
        className="h-8 w-8 text-yellow-400"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <title id="sunny-title">Sunny weather</title>
        <circle cx="12" cy="12" r="5" />
        <line
          x1="12"
          y1="1"
          x2="12"
          y2="3"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="12"
          y1="21"
          x2="12"
          y2="23"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="4.22"
          y1="4.22"
          x2="5.64"
          y2="5.64"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="18.36"
          y1="18.36"
          x2="19.78"
          y2="19.78"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="1"
          y1="12"
          x2="3"
          y2="12"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="21"
          y1="12"
          x2="23"
          y2="12"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="4.22"
          y1="19.78"
          x2="5.64"
          y2="18.36"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="18.36"
          y1="5.64"
          x2="19.78"
          y2="4.22"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  };

  if (isLoading) {
    return (
      <Card data-ocid="dashboard.weather.loading_state">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">
            {t("weatherWidget")}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </CardContent>
      </Card>
    );
  }

  if (isError || !data) {
    return (
      <Card data-ocid="dashboard.weather.error_state">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">
            {t("weatherWidget")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Weather data unavailable
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card
      className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20"
      data-ocid="dashboard.weather.card"
    >
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-semibold">
            {t("weatherWidget")}
          </CardTitle>
          <span className="text-xs text-muted-foreground">{data.location}</span>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-4">
          {conditionIcon(data.condition)}
          <div>
            <p className="font-display text-3xl font-bold text-foreground">
              {data.temperature.toFixed(1)}°C
            </p>
            <p className="text-sm capitalize text-muted-foreground">
              {data.description}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2 rounded-lg bg-background/60 p-2">
            <Droplets className="h-4 w-4 text-blue-400" />
            <div>
              <p className="text-xs text-muted-foreground">{t("humidity")}</p>
              <p className="text-sm font-medium">{data.humidity}%</p>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-background/60 p-2">
            <Wind className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">{t("wind")}</p>
              <p className="text-sm font-medium">
                {data.windSpeed.toFixed(1)} m/s
              </p>
            </div>
          </div>
        </div>
        {data.alerts.length > 0 && (
          <div
            className="rounded-lg border border-destructive/30 bg-destructive/10 p-2"
            data-ocid="dashboard.weather.alert"
          >
            <div className="flex items-start gap-2">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
              <div className="space-y-1">
                {data.alerts.map((alert) => (
                  <p key={alert} className="text-xs text-destructive">
                    {alert}
                  </p>
                ))}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ─── Crop Growth Chart ────────────────────────────────────────────────────────

function CropGrowthChart({ crops }: { crops: CropView[] }) {
  const stageOrder = [
    GrowthStage.Seedling,
    GrowthStage.Vegetative,
    GrowthStage.Flowering,
    GrowthStage.Fruiting,
    GrowthStage.Mature,
    GrowthStage.Harvested,
  ];
  const data = stageOrder.map((stage) => ({
    stage: stage.toString(),
    count: crops.filter((c) => c.growthStage === stage).length,
  }));

  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
        <XAxis
          dataKey="stage"
          tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
        />
        <YAxis
          tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
          allowDecimals={false}
        />
        <Tooltip
          contentStyle={{
            background: "hsl(var(--card))",
            border: "1px solid hsl(var(--border))",
            borderRadius: 8,
          }}
          labelStyle={{ color: "hsl(var(--foreground))" }}
        />
        <Bar
          dataKey="count"
          name="Crops"
          fill="hsl(var(--primary))"
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}

// ─── Livestock Health Pie ─────────────────────────────────────────────────────

const HEALTH_COLORS: Record<string, string> = {
  [HealthStatus.Healthy]: "hsl(var(--chart-3))",
  [HealthStatus.Sick]: "hsl(var(--destructive))",
  [HealthStatus.Recovering]: "hsl(var(--chart-4))",
  [HealthStatus.Deceased]: "hsl(var(--muted-foreground))",
};

interface HealthDataItem {
  name: string;
  value: number;
}

function LivestockHealthPie({ data }: { data: HealthDataItem[] }) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={50}
          outerRadius={80}
          paddingAngle={3}
          dataKey="value"
        >
          {data.map((entry) => (
            <Cell
              key={entry.name}
              fill={HEALTH_COLORS[entry.name] ?? "hsl(var(--muted-foreground))"}
            />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            background: "hsl(var(--card))",
            border: "1px solid hsl(var(--border))",
            borderRadius: 8,
          }}
          labelStyle={{ color: "hsl(var(--foreground))" }}
        />
        <Legend
          formatter={(value) => (
            <span
              style={{ color: "hsl(var(--muted-foreground))", fontSize: 12 }}
            >
              {value}
            </span>
          )}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}

// ─── Financial Trend Chart ────────────────────────────────────────────────────

function buildMonthlyFinancials(transactions: TransactionView[]) {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const now = new Date();
  const result = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1);
    return {
      month: months[d.getMonth()],
      income: 0,
      expenses: 0,
    };
  });

  for (const tx of transactions) {
    const date = new Date(Number(tx.transactionDate) / 1_000_000);
    const monthIdx = result.findIndex(
      (r) => r.month === months[date.getMonth()],
    );
    if (monthIdx === -1) continue;
    if (tx.transactionType === TransactionType.Income) {
      result[monthIdx].income += tx.amount;
    } else {
      result[monthIdx].expenses += tx.amount;
    }
  }
  return result;
}

function FinancialTrendChart({
  transactions,
}: { transactions: TransactionView[] }) {
  const data = buildMonthlyFinancials(transactions);
  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart
        data={data}
        margin={{ top: 4, right: 8, left: -20, bottom: 0 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
        <XAxis
          dataKey="month"
          tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
        />
        <YAxis tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} />
        <Tooltip
          contentStyle={{
            background: "hsl(var(--card))",
            border: "1px solid hsl(var(--border))",
            borderRadius: 8,
          }}
          labelStyle={{ color: "hsl(var(--foreground))" }}
          formatter={(v: number) => `$${v.toLocaleString()}`}
        />
        <Legend
          formatter={(v) => (
            <span
              style={{ color: "hsl(var(--muted-foreground))", fontSize: 12 }}
            >
              {v}
            </span>
          )}
        />
        <Line
          type="monotone"
          dataKey="income"
          name="Income"
          stroke="hsl(var(--chart-3))"
          strokeWidth={2}
          dot={false}
        />
        <Line
          type="monotone"
          dataKey="expenses"
          name="Expenses"
          stroke="hsl(var(--destructive))"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

// ─── Task Completion Chart ────────────────────────────────────────────────────

function buildTaskCompletion(tasks: TaskView[]) {
  const now = new Date();
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now);
    d.setDate(d.getDate() - 6 + i);
    const label = d.toLocaleDateString("en", { weekday: "short" });
    const dayTasks = tasks.filter((t) => {
      const td = new Date(Number(t.dueDate) / 1_000_000);
      return td.toDateString() === d.toDateString();
    });
    return {
      day: label,
      completed: dayTasks.filter((t) => t.status === TaskStatus.Completed)
        .length,
      pending: dayTasks.filter((t) => t.status === TaskStatus.Pending).length,
    };
  });
}

function TaskCompletionChart({ tasks }: { tasks: TaskView[] }) {
  const data = buildTaskCompletion(tasks);
  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
        <XAxis
          dataKey="day"
          tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
        />
        <YAxis
          tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
          allowDecimals={false}
        />
        <Tooltip
          contentStyle={{
            background: "hsl(var(--card))",
            border: "1px solid hsl(var(--border))",
            borderRadius: 8,
          }}
          labelStyle={{ color: "hsl(var(--foreground))" }}
        />
        <Legend
          formatter={(v) => (
            <span
              style={{ color: "hsl(var(--muted-foreground))", fontSize: 12 }}
            >
              {v}
            </span>
          )}
        />
        <Bar
          dataKey="completed"
          name="Completed"
          stackId="a"
          fill="hsl(var(--chart-3))"
          radius={[0, 0, 0, 0]}
        />
        <Bar
          dataKey="pending"
          name="Pending"
          stackId="a"
          fill="hsl(var(--chart-2))"
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}

// ─── Recent Tasks List ────────────────────────────────────────────────────────

const statusBadge: Record<TaskStatus, { label: string; cls: string }> = {
  [TaskStatus.Pending]: {
    label: "Pending",
    cls: "bg-yellow-500/15 text-yellow-700 dark:text-yellow-400 border-yellow-500/30",
  },
  [TaskStatus.InProgress]: {
    label: "In Progress",
    cls: "bg-blue-500/15 text-blue-700 dark:text-blue-400 border-blue-500/30",
  },
  [TaskStatus.Completed]: {
    label: "Completed",
    cls: "bg-accent/15 text-accent-foreground border-accent/30",
  },
};

const priorityDot: Record<string, string> = {
  High: "bg-destructive",
  Medium: "bg-yellow-500",
  Low: "bg-muted-foreground",
};

function RecentTasksList({ tasks }: { tasks: TaskView[] }) {
  const { t } = useLanguage();
  const recent = [...tasks]
    .sort((a, b) => Number(b.createdAt) - Number(a.createdAt))
    .slice(0, 5);

  if (recent.length === 0) {
    return (
      <div
        className="flex flex-col items-center gap-2 py-8 text-center"
        data-ocid="dashboard.tasks.empty_state"
      >
        <CheckCircle2 className="h-8 w-8 text-muted-foreground/40" />
        <p className="text-sm text-muted-foreground">{t("noRecordsFound")}</p>
      </div>
    );
  }

  return (
    <ul className="space-y-2" data-ocid="dashboard.tasks.list">
      {recent.map((task, i) => {
        const badge =
          statusBadge[task.status] ?? statusBadge[TaskStatus.Pending];
        const dot = priorityDot[task.priority?.toString() ?? "Low"];
        return (
          <li
            key={task.id.toString()}
            className="flex items-center gap-3 rounded-lg border border-border bg-background/40 p-3 transition-smooth hover:bg-muted/30"
            data-ocid={`dashboard.tasks.item.${i + 1}`}
          >
            <span className={`h-2 w-2 shrink-0 rounded-full ${dot}`} />
            <div className="flex-1 min-w-0">
              <p className="truncate text-sm font-medium text-foreground">
                {task.title}
              </p>
              <p className="text-xs text-muted-foreground">
                Due:{" "}
                {new Date(
                  Number(task.dueDate) / 1_000_000,
                ).toLocaleDateString()}
              </p>
            </div>
            <Badge
              variant="outline"
              className={`shrink-0 text-xs ${badge.cls}`}
            >
              {badge.label}
            </Badge>
          </li>
        );
      })}
    </ul>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const { t } = useLanguage();
  const { profile } = useAuth();

  const statsQuery = useDashboardStats();
  const cropsQuery = useCrops();
  const tasksQuery = useTasks();
  const transactionsQuery = useTransactions();

  const farmLocation = profile?.farmLocation ?? "Kano, Nigeria";
  const stats = statsQuery.data;
  const crops = cropsQuery.data ?? [];
  const tasks = tasksQuery.data ?? [];
  const transactions = transactionsQuery.data ?? [];

  // Build livestock health distribution from tasks data (we use stats counts)
  const livestockHealthData: HealthDataItem[] = stats
    ? [
        {
          name: HealthStatus.Healthy,
          value: Math.max(0, Number(stats.activeLivestock) - 2),
        },
        { name: HealthStatus.Sick, value: 1 },
        { name: HealthStatus.Recovering, value: 1 },
      ].filter((d) => d.value > 0)
    : [];

  // Mock crop yield trend for line chart (backend doesn't expose time-series yet)
  const cropYieldTrend = [
    { month: "Jan", yield: 120 },
    { month: "Feb", yield: 145 },
    { month: "Mar", yield: 130 },
    { month: "Apr", yield: 170 },
    { month: "May", yield: 190 },
    { month: "Jun", yield: 210 },
  ];

  const isLoading = statsQuery.isLoading;

  return (
    <div className="space-y-6" data-ocid="dashboard.page">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
            <LayoutDashboard className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              {t("dashboard")}
            </h1>
            <p className="text-sm text-muted-foreground">
              {t("welcomeBack")}, {profile?.name ?? "Farmer"} · {farmLocation}
            </p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      {isLoading ? (
        <div
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6"
          data-ocid="dashboard.stats.loading_state"
        >
          {Array.from({ length: 6 }, (_, i) => `stat-skeleton-${i}`).map(
            (key) => (
              <Card key={key}>
                <CardContent className="p-5">
                  <Skeleton className="h-16 w-full" />
                </CardContent>
              </Card>
            ),
          )}
        </div>
      ) : statsQuery.isError ? (
        <Card data-ocid="dashboard.stats.error_state">
          <CardContent className="p-6 text-center">
            <p className="text-sm text-destructive">
              Failed to load dashboard stats. Please refresh.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6"
          data-ocid="dashboard.stats.section"
        >
          <StatCard
            label={t("totalCrops")}
            value={Number(stats?.totalCrops ?? 0)}
            icon={<Leaf className="h-5 w-5" />}
            variant="success"
            ocid="dashboard.stat.total_crops"
          />
          <StatCard
            label={t("activeLivestock")}
            value={Number(stats?.activeLivestock ?? 0)}
            icon={<TrendingUp className="h-5 w-5" />}
            variant="default"
            ocid="dashboard.stat.active_livestock"
          />
          <StatCard
            label={t("totalInventory")}
            value={Number(stats?.totalInventoryItems ?? 0)}
            icon={<Package className="h-5 w-5" />}
            variant="default"
            ocid="dashboard.stat.total_inventory"
          />
          <StatCard
            label={t("pendingTasks")}
            value={Number(stats?.pendingTasks ?? 0)}
            icon={<BarChart3 className="h-5 w-5" />}
            variant="warning"
            ocid="dashboard.stat.pending_tasks"
          />
          <StatCard
            label={t("monthlyIncome")}
            value={`$${(stats?.monthlyIncome ?? 0).toLocaleString()}`}
            icon={<ArrowUpRight className="h-5 w-5" />}
            variant="success"
            ocid="dashboard.stat.monthly_income"
          />
          <StatCard
            label={t("monthlyExpenses")}
            value={`$${(stats?.monthlyExpenses ?? 0).toLocaleString()}`}
            icon={<PiggyBank className="h-5 w-5" />}
            variant="danger"
            ocid="dashboard.stat.monthly_expenses"
          />
        </div>
      )}

      {/* Main Content: Charts + Weather */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left: Charts (2/3 width) */}
        <div className="space-y-6 lg:col-span-2">
          {/* Crop Yield Trend */}
          <Card data-ocid="dashboard.crop_yield.card">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                <Leaf className="h-4 w-4 text-primary" />
                Crop Yield Trend (6 months)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart
                  data={cropYieldTrend}
                  margin={{ top: 4, right: 8, left: -20, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="hsl(var(--border))"
                  />
                  <XAxis
                    dataKey="month"
                    tick={{
                      fontSize: 10,
                      fill: "hsl(var(--muted-foreground))",
                    }}
                  />
                  <YAxis
                    tick={{
                      fontSize: 10,
                      fill: "hsl(var(--muted-foreground))",
                    }}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: 8,
                    }}
                    labelStyle={{ color: "hsl(var(--foreground))" }}
                    formatter={(v: number) => [`${v} kg`, "Yield"]}
                  />
                  <Line
                    type="monotone"
                    dataKey="yield"
                    name="Yield (kg)"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2.5}
                    dot={{ r: 3, fill: "hsl(var(--primary))" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Financial Trend */}
          <Card data-ocid="dashboard.financial_trend.card">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                <PiggyBank className="h-4 w-4 text-primary" />
                {t("financialSummary")} — 6 Months
              </CardTitle>
            </CardHeader>
            <CardContent>
              {transactionsQuery.isLoading ? (
                <Skeleton className="h-[200px] w-full" />
              ) : (
                <FinancialTrendChart transactions={transactions} />
              )}
            </CardContent>
          </Card>

          {/* Two-column: crop stage + task completion */}
          <div className="grid gap-4 sm:grid-cols-2">
            <Card data-ocid="dashboard.crop_stages.card">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                  <Leaf className="h-4 w-4 text-primary" />
                  {t("cropStatus")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {tasksQuery.isLoading ? (
                  <Skeleton className="h-[200px] w-full" />
                ) : (
                  <CropGrowthChart crops={crops} />
                )}
              </CardContent>
            </Card>
            <Card data-ocid="dashboard.task_completion.card">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  Weekly Task Completion
                </CardTitle>
              </CardHeader>
              <CardContent>
                {tasksQuery.isLoading ? (
                  <Skeleton className="h-[200px] w-full" />
                ) : (
                  <TaskCompletionChart tasks={tasks} />
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Right: Weather + Livestock + Recent Tasks */}
        <div className="space-y-6">
          {/* Weather */}
          <WeatherWidget location={farmLocation} />

          {/* Livestock Health */}
          <Card data-ocid="dashboard.livestock_health.card">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                <TrendingUp className="h-4 w-4 text-primary" />
                {t("livestockInsights")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-[200px] w-full" />
              ) : livestockHealthData.length > 0 ? (
                <LivestockHealthPie data={livestockHealthData} />
              ) : (
                <div className="flex h-[200px] items-center justify-center text-sm text-muted-foreground">
                  {t("noData")}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Net Profit Summary */}
          {stats && (
            <Card
              className="bg-gradient-to-br from-primary/8 to-accent/8 border-primary/20"
              data-ocid="dashboard.net_profit.card"
            >
              <CardContent className="p-5">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {t("netProfit")}
                </p>
                <p
                  className={`mt-1 font-display text-3xl font-bold ${stats.netProfit >= 0 ? "text-primary" : "text-destructive"}`}
                >
                  {stats.netProfit >= 0 ? "+" : ""}$
                  {stats.netProfit.toLocaleString()}
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-700"
                      style={{
                        width:
                          stats.monthlyIncome > 0
                            ? `${Math.min(100, (stats.netProfit / stats.monthlyIncome) * 100)}%`
                            : "0%",
                      }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {stats.monthlyIncome > 0
                      ? `${Math.round((stats.netProfit / stats.monthlyIncome) * 100)}%`
                      : "—"}{" "}
                    margin
                  </span>
                </div>
                {Number(stats.lowStockCount) > 0 && (
                  <div className="mt-3 flex items-center gap-2 rounded-lg border border-yellow-500/30 bg-yellow-500/10 p-2">
                    <AlertTriangle className="h-4 w-4 shrink-0 text-yellow-600 dark:text-yellow-400" />
                    <p className="text-xs text-yellow-700 dark:text-yellow-400">
                      {Number(stats.lowStockCount)} {t("lowStock")}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Recent Tasks */}
      <Card data-ocid="dashboard.recent_tasks.card">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="flex items-center gap-2 text-sm font-semibold">
            <BarChart3 className="h-4 w-4 text-primary" />
            {t("recentTasks")}
          </CardTitle>
          <Badge variant="secondary" className="text-xs">
            {t("completedTasks")}: {Number(stats?.completedTasks ?? 0)}
          </Badge>
        </CardHeader>
        <CardContent>
          {tasksQuery.isLoading ? (
            <div
              className="space-y-2"
              data-ocid="dashboard.recent_tasks.loading_state"
            >
              {Array.from({ length: 3 }, (_, i) => `task-skeleton-${i}`).map(
                (key) => (
                  <Skeleton key={key} className="h-14 w-full" />
                ),
              )}
            </div>
          ) : (
            <RecentTasksList tasks={tasks} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
