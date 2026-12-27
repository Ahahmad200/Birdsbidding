import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  BarChart3,
  CheckCircle2,
  DollarSign,
  Leaf,
  TrendingUp,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useLanguage } from "../hooks/useLanguage";
import {
  useCrops,
  useDashboardStats,
  useTasks,
  useTransactions,
} from "../hooks/useQueries";
import { GrowthStage, TaskStatus, TransactionType } from "../types";

// ─── Crop Summary Chart ───────────────────────────────────────────────────────

const STAGE_LABELS: Record<string, string> = {
  [GrowthStage.Seedling]: "Seedling",
  [GrowthStage.Vegetative]: "Vegetative",
  [GrowthStage.Flowering]: "Flowering",
  [GrowthStage.Fruiting]: "Fruiting",
  [GrowthStage.Mature]: "Mature",
  [GrowthStage.Harvested]: "Harvested",
};

const STAGE_COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
  "hsl(var(--muted-foreground))",
];

function CropSummaryChart() {
  const { data: crops = [], isLoading } = useCrops();

  const data = Object.values(GrowthStage).map((stage, i) => ({
    name: STAGE_LABELS[stage] ?? stage,
    count: crops.filter((c) => c.growthStage === stage).length,
    color: STAGE_COLORS[i % STAGE_COLORS.length],
  }));

  return (
    <Card data-ocid="reports.crop_summary.card">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-sm font-semibold">
          <Leaf className="h-4 w-4 text-primary" />
          Crop Growth Distribution
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Skeleton className="h-52 w-full" />
        ) : (
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                outerRadius={75}
                innerRadius={40}
                dataKey="count"
                paddingAngle={3}
                label={({ name, count }) =>
                  count > 0 ? `${name}: ${count}` : ""
                }
                labelLine={false}
              >
                {data.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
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
                    style={{
                      color: "hsl(var(--muted-foreground))",
                      fontSize: 11,
                    }}
                  >
                    {value}
                  </span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}

// ─── Financial Summary Chart ──────────────────────────────────────────────────

const MONTHS = [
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

function FinancialSummaryChart() {
  const { data: transactions = [], isLoading } = useTransactions();

  const now = new Date();
  const data = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1);
    const monthLabel = MONTHS[d.getMonth()];
    const income = transactions
      .filter((tx) => {
        const date = new Date(Number(tx.transactionDate / 1_000_000n));
        return (
          date.getMonth() === d.getMonth() &&
          date.getFullYear() === d.getFullYear() &&
          tx.transactionType === TransactionType.Income
        );
      })
      .reduce((sum, tx) => sum + tx.amount, 0);
    const expenses = transactions
      .filter((tx) => {
        const date = new Date(Number(tx.transactionDate / 1_000_000n));
        return (
          date.getMonth() === d.getMonth() &&
          date.getFullYear() === d.getFullYear() &&
          tx.transactionType === TransactionType.Expense
        );
      })
      .reduce((sum, tx) => sum + tx.amount, 0);
    return { month: monthLabel, income, expenses };
  });

  return (
    <Card data-ocid="reports.financial_summary.card">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-sm font-semibold">
          <DollarSign className="h-4 w-4 text-primary" />
          Financial Overview — Last 6 Months
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Skeleton className="h-52 w-full" />
        ) : (
          <ResponsiveContainer width="100%" height={200}>
            <BarChart
              data={data}
              margin={{ top: 4, right: 8, left: -20, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="hsl(var(--border))"
              />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
              />
              <YAxis
                tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
              />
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
                    style={{
                      color: "hsl(var(--muted-foreground))",
                      fontSize: 11,
                    }}
                  >
                    {v}
                  </span>
                )}
              />
              <Bar
                dataKey="income"
                name="Income"
                fill="hsl(var(--chart-3))"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="expenses"
                name="Expenses"
                fill="hsl(var(--destructive))"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}

// ─── Task Completion Chart ────────────────────────────────────────────────────

const STATUS_COLORS: Record<string, string> = {
  Completed: "hsl(var(--chart-3))",
  "In Progress": "hsl(var(--chart-2))",
  Pending: "hsl(var(--chart-4))",
};

function TaskCompletionChart() {
  const { data: tasks = [], isLoading } = useTasks();

  const data = [
    {
      name: "Completed",
      value: tasks.filter((t) => t.status === TaskStatus.Completed).length,
    },
    {
      name: "In Progress",
      value: tasks.filter((t) => t.status === TaskStatus.InProgress).length,
    },
    {
      name: "Pending",
      value: tasks.filter((t) => t.status === TaskStatus.Pending).length,
    },
  ].filter((d) => d.value > 0);

  return (
    <Card data-ocid="reports.task_completion.card">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-sm font-semibold">
          <CheckCircle2 className="h-4 w-4 text-primary" />
          Task Completion Status
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Skeleton className="h-52 w-full" />
        ) : data.length === 0 ? (
          <div className="flex h-52 items-center justify-center text-sm text-muted-foreground">
            No task data available
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                outerRadius={75}
                innerRadius={40}
                dataKey="value"
                paddingAngle={3}
              >
                {data.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={
                      STATUS_COLORS[entry.name] ??
                      "hsl(var(--muted-foreground))"
                    }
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
                    style={{
                      color: "hsl(var(--muted-foreground))",
                      fontSize: 11,
                    }}
                  >
                    {value}
                  </span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}

// ─── KPI Summary Row ──────────────────────────────────────────────────────────

function KpiRow() {
  const { data: stats, isLoading } = useDashboardStats();

  const kpis = [
    {
      label: "Total Crops",
      value: Number(stats?.totalCrops ?? 0),
      icon: <Leaf className="h-5 w-5" />,
      color: "bg-primary/10 text-primary",
    },
    {
      label: "Active Livestock",
      value: Number(stats?.activeLivestock ?? 0),
      icon: <TrendingUp className="h-5 w-5" />,
      color: "bg-accent/10 text-accent-foreground",
    },
    {
      label: "Tasks Completed",
      value: Number(stats?.completedTasks ?? 0),
      icon: <CheckCircle2 className="h-5 w-5" />,
      color: "bg-chart-3/10 text-chart-3",
    },
    {
      label: "Net Profit",
      value: `$${(stats?.netProfit ?? 0).toLocaleString()}`,
      icon: <DollarSign className="h-5 w-5" />,
      color:
        (stats?.netProfit ?? 0) >= 0
          ? "bg-primary/10 text-primary"
          : "bg-destructive/10 text-destructive",
    },
  ];

  return (
    <div
      className="grid grid-cols-2 gap-4 sm:grid-cols-4"
      data-ocid="reports.kpi.section"
    >
      {kpis.map((kpi) => (
        <Card key={kpi.label}>
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${kpi.color}`}
              >
                {kpi.icon}
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs text-muted-foreground">
                  {kpi.label}
                </p>
                {isLoading ? (
                  <Skeleton className="mt-1 h-5 w-16" />
                ) : (
                  <p className="font-display text-lg font-bold text-foreground">
                    {kpi.value}
                  </p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function ReportsPage() {
  const { t } = useLanguage();

  return (
    <div className="space-y-6" data-ocid="reports.page">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
          <BarChart3 className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            {t("reports")}
          </h1>
          <p className="text-sm text-muted-foreground">
            Analytics &amp; performance overview
          </p>
        </div>
      </div>

      {/* KPI Row */}
      <KpiRow />

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        <CropSummaryChart />
        <FinancialSummaryChart />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <TaskCompletionChart />
        {/* Placeholder section for future GPS/Mapping report */}
        <Card data-ocid="reports.coming_soon.card">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-semibold">
              <BarChart3 className="h-4 w-4 text-primary" />
              Yield Forecast
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex h-52 flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-muted/20 text-center">
              <TrendingUp className="h-8 w-8 text-muted-foreground/50" />
              <p className="text-sm font-medium text-muted-foreground">
                Coming Soon
              </p>
              <p className="max-w-xs text-xs text-muted-foreground/70">
                Yield forecasting charts will appear here once enough harvest
                data has been recorded.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
