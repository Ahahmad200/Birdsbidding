import { u as useLanguage, j as jsxRuntimeExports, e as ChartColumn, C as Card, f as CardHeader, g as CardTitle, b as CardContent, T as TrendingUp, d as Leaf, a1 as DollarSign, G as GrowthStage, i as TransactionType, h as TaskStatus } from "./index-DdNgYHzs.js";
import { S as Skeleton } from "./skeleton-UKmorlJ2.js";
import { u as useDashboardStats, a as useCrops, R as ResponsiveContainer, f as Cell, T as Tooltip, L as Legend, c as useTransactions, B as BarChart, C as CartesianGrid, X as XAxis, Y as YAxis, d as Bar, b as useTasks } from "./useQueries-Dm2DRYOJ.js";
import { C as CircleCheck, P as PieChart, a as Pie } from "./PieChart-_2yBZ0eW.js";
const STAGE_LABELS = {
  [GrowthStage.Seedling]: "Seedling",
  [GrowthStage.Vegetative]: "Vegetative",
  [GrowthStage.Flowering]: "Flowering",
  [GrowthStage.Fruiting]: "Fruiting",
  [GrowthStage.Mature]: "Mature",
  [GrowthStage.Harvested]: "Harvested"
};
const STAGE_COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
  "hsl(var(--muted-foreground))"
];
function CropSummaryChart() {
  const { data: crops = [], isLoading } = useCrops();
  const data = Object.values(GrowthStage).map((stage, i) => ({
    name: STAGE_LABELS[stage] ?? stage,
    count: crops.filter((c) => c.growthStage === stage).length,
    color: STAGE_COLORS[i % STAGE_COLORS.length]
  }));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { "data-ocid": "reports.crop_summary.card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "flex items-center gap-2 text-sm font-semibold", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { className: "h-4 w-4 text-primary" }),
      "Crop Growth Distribution"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-52 w-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 200, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PieChart, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Pie,
        {
          data,
          cx: "50%",
          cy: "50%",
          outerRadius: 75,
          innerRadius: 40,
          dataKey: "count",
          paddingAngle: 3,
          label: ({ name, count }) => count > 0 ? `${name}: ${count}` : "",
          labelLine: false,
          children: data.map((entry) => /* @__PURE__ */ jsxRuntimeExports.jsx(Cell, { fill: entry.color }, entry.name))
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Tooltip,
        {
          contentStyle: {
            background: "hsl(var(--card))",
            border: "1px solid hsl(var(--border))",
            borderRadius: 8
          },
          labelStyle: { color: "hsl(var(--foreground))" }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Legend,
        {
          formatter: (value) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              style: {
                color: "hsl(var(--muted-foreground))",
                fontSize: 11
              },
              children: value
            }
          )
        }
      )
    ] }) }) })
  ] });
}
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
  "Dec"
];
function FinancialSummaryChart() {
  const { data: transactions = [], isLoading } = useTransactions();
  const now = /* @__PURE__ */ new Date();
  const data = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1);
    const monthLabel = MONTHS[d.getMonth()];
    const income = transactions.filter((tx) => {
      const date = new Date(Number(tx.transactionDate / 1000000n));
      return date.getMonth() === d.getMonth() && date.getFullYear() === d.getFullYear() && tx.transactionType === TransactionType.Income;
    }).reduce((sum, tx) => sum + tx.amount, 0);
    const expenses = transactions.filter((tx) => {
      const date = new Date(Number(tx.transactionDate / 1000000n));
      return date.getMonth() === d.getMonth() && date.getFullYear() === d.getFullYear() && tx.transactionType === TransactionType.Expense;
    }).reduce((sum, tx) => sum + tx.amount, 0);
    return { month: monthLabel, income, expenses };
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { "data-ocid": "reports.financial_summary.card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "flex items-center gap-2 text-sm font-semibold", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "h-4 w-4 text-primary" }),
      "Financial Overview — Last 6 Months"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-52 w-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 200, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      BarChart,
      {
        data,
        margin: { top: 4, right: 8, left: -20, bottom: 0 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            CartesianGrid,
            {
              strokeDasharray: "3 3",
              stroke: "hsl(var(--border))"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            XAxis,
            {
              dataKey: "month",
              tick: { fontSize: 10, fill: "hsl(var(--muted-foreground))" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            YAxis,
            {
              tick: { fontSize: 10, fill: "hsl(var(--muted-foreground))" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Tooltip,
            {
              contentStyle: {
                background: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: 8
              },
              labelStyle: { color: "hsl(var(--foreground))" },
              formatter: (v) => `$${v.toLocaleString()}`
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Legend,
            {
              formatter: (v) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  style: {
                    color: "hsl(var(--muted-foreground))",
                    fontSize: 11
                  },
                  children: v
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Bar,
            {
              dataKey: "income",
              name: "Income",
              fill: "hsl(var(--chart-3))",
              radius: [4, 4, 0, 0]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Bar,
            {
              dataKey: "expenses",
              name: "Expenses",
              fill: "hsl(var(--destructive))",
              radius: [4, 4, 0, 0]
            }
          )
        ]
      }
    ) }) })
  ] });
}
const STATUS_COLORS = {
  Completed: "hsl(var(--chart-3))",
  "In Progress": "hsl(var(--chart-2))",
  Pending: "hsl(var(--chart-4))"
};
function TaskCompletionChart() {
  const { data: tasks = [], isLoading } = useTasks();
  const data = [
    {
      name: "Completed",
      value: tasks.filter((t) => t.status === TaskStatus.Completed).length
    },
    {
      name: "In Progress",
      value: tasks.filter((t) => t.status === TaskStatus.InProgress).length
    },
    {
      name: "Pending",
      value: tasks.filter((t) => t.status === TaskStatus.Pending).length
    }
  ].filter((d) => d.value > 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { "data-ocid": "reports.task_completion.card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "flex items-center gap-2 text-sm font-semibold", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4 text-primary" }),
      "Task Completion Status"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-52 w-full" }) : data.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-52 items-center justify-center text-sm text-muted-foreground", children: "No task data available" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 200, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PieChart, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Pie,
        {
          data,
          cx: "50%",
          cy: "50%",
          outerRadius: 75,
          innerRadius: 40,
          dataKey: "value",
          paddingAngle: 3,
          children: data.map((entry) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Cell,
            {
              fill: STATUS_COLORS[entry.name] ?? "hsl(var(--muted-foreground))"
            },
            entry.name
          ))
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Tooltip,
        {
          contentStyle: {
            background: "hsl(var(--card))",
            border: "1px solid hsl(var(--border))",
            borderRadius: 8
          },
          labelStyle: { color: "hsl(var(--foreground))" }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Legend,
        {
          formatter: (value) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              style: {
                color: "hsl(var(--muted-foreground))",
                fontSize: 11
              },
              children: value
            }
          )
        }
      )
    ] }) }) })
  ] });
}
function KpiRow() {
  const { data: stats, isLoading } = useDashboardStats();
  const kpis = [
    {
      label: "Total Crops",
      value: Number((stats == null ? void 0 : stats.totalCrops) ?? 0),
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { className: "h-5 w-5" }),
      color: "bg-primary/10 text-primary"
    },
    {
      label: "Active Livestock",
      value: Number((stats == null ? void 0 : stats.activeLivestock) ?? 0),
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-5 w-5" }),
      color: "bg-accent/10 text-accent-foreground"
    },
    {
      label: "Tasks Completed",
      value: Number((stats == null ? void 0 : stats.completedTasks) ?? 0),
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-5 w-5" }),
      color: "bg-chart-3/10 text-chart-3"
    },
    {
      label: "Net Profit",
      value: `$${((stats == null ? void 0 : stats.netProfit) ?? 0).toLocaleString()}`,
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "h-5 w-5" }),
      color: ((stats == null ? void 0 : stats.netProfit) ?? 0) >= 0 ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "grid grid-cols-2 gap-4 sm:grid-cols-4",
      "data-ocid": "reports.kpi.section",
      children: kpis.map((kpi) => /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${kpi.color}`,
            children: kpi.icon
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-xs text-muted-foreground", children: kpi.label }),
          isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "mt-1 h-5 w-16" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-lg font-bold text-foreground", children: kpi.value })
        ] })
      ] }) }) }, kpi.label))
    }
  );
}
function ReportsPage() {
  const { t } = useLanguage();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "reports.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "h-5 w-5 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: t("reports") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Analytics & performance overview" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(KpiRow, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 lg:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CropSummaryChart, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FinancialSummaryChart, {})
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 lg:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TaskCompletionChart, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { "data-ocid": "reports.coming_soon.card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "flex items-center gap-2 text-sm font-semibold", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "h-4 w-4 text-primary" }),
          "Yield Forecast"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-52 flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-muted/20 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-8 w-8 text-muted-foreground/50" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-muted-foreground", children: "Coming Soon" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "max-w-xs text-xs text-muted-foreground/70", children: "Yield forecasting charts will appear here once enough harvest data has been recorded." })
        ] }) })
      ] })
    ] })
  ] });
}
export {
  ReportsPage as default
};
