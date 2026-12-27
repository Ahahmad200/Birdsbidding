import { c as createLucideIcon, u as useLanguage, a as useAuth, H as HealthStatus, j as jsxRuntimeExports, L as LayoutDashboard, C as Card, b as CardContent, d as Leaf, T as TrendingUp, P as Package, e as ChartColumn, f as CardHeader, g as CardTitle, B as Badge, G as GrowthStage, h as TaskStatus, i as TransactionType } from "./index-DdNgYHzs.js";
import { S as Skeleton } from "./skeleton-UKmorlJ2.js";
import { u as useDashboardStats, a as useCrops, b as useTasks, c as useTransactions, R as ResponsiveContainer, C as CartesianGrid, X as XAxis, Y as YAxis, T as Tooltip, L as Legend, B as BarChart, d as Bar, e as useWeather, f as Cell } from "./useQueries-Dm2DRYOJ.js";
import { L as LineChart, a as Line } from "./LineChart-DuSqpUCQ.js";
import { C as CircleCheck, P as PieChart, a as Pie } from "./PieChart-_2yBZ0eW.js";
import { T as TriangleAlert } from "./triangle-alert-Dx1tNlq-.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  ["path", { d: "m7 7 10 10", key: "1fmybs" }],
  ["path", { d: "M17 7v10H7", key: "6fjiku" }]
];
const ArrowDownRight = createLucideIcon("arrow-down-right", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
];
const ArrowUpRight = createLucideIcon("arrow-up-right", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "M16 14v6", key: "1j4efv" }],
  ["path", { d: "M8 14v6", key: "17c4r9" }],
  ["path", { d: "M12 16v6", key: "c8a4gj" }]
];
const CloudRain = createLucideIcon("cloud-rain", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",
      key: "1ptgy4"
    }
  ],
  [
    "path",
    {
      d: "M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",
      key: "1sl1rz"
    }
  ]
];
const Droplets = createLucideIcon("droplets", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z",
      key: "1piglc"
    }
  ],
  ["path", { d: "M16 10h.01", key: "1m94wz" }],
  ["path", { d: "M2 8v1a2 2 0 0 0 2 2h1", key: "1env43" }]
];
const PiggyBank = createLucideIcon("piggy-bank", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12.8 19.6A2 2 0 1 0 14 16H2", key: "148xed" }],
  ["path", { d: "M17.5 8a2.5 2.5 0 1 1 2 4H2", key: "1u4tom" }],
  ["path", { d: "M9.8 4.4A2 2 0 1 1 11 8H2", key: "75valh" }]
];
const Wind = createLucideIcon("wind", __iconNode);
function StatCard({
  label,
  value,
  icon,
  trend,
  variant = "default",
  ocid
}) {
  const variantBg = {
    default: "bg-primary/10 text-primary",
    success: "bg-accent/10 text-accent-foreground",
    warning: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    danger: "bg-destructive/10 text-destructive"
  }[variant];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "transition-smooth hover:shadow-md", "data-ocid": ocid, children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium uppercase tracking-wider text-muted-foreground", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 font-display text-2xl font-bold text-foreground leading-tight", children: value }),
      trend && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: `mt-1 flex items-center gap-1 text-xs font-medium ${trend.positive ? "text-accent-foreground" : "text-destructive"}`,
          children: [
            trend.positive ? /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "h-3 w-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDownRight, { className: "h-3 w-3" }),
            Math.abs(trend.value),
            "% vs last month"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${variantBg}`,
        children: icon
      }
    )
  ] }) }) });
}
function WeatherWidget({ location }) {
  const { t } = useLanguage();
  const { data, isLoading, isError } = useWeather(location);
  const conditionIcon = (cond) => {
    const c = cond.toLowerCase();
    if (c.includes("rain"))
      return /* @__PURE__ */ jsxRuntimeExports.jsx(CloudRain, { className: "h-8 w-8 text-blue-400" });
    if (c.includes("wind"))
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Wind, { className: "h-8 w-8 text-muted-foreground" });
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "svg",
      {
        "aria-labelledby": "sunny-title",
        role: "img",
        className: "h-8 w-8 text-yellow-400",
        viewBox: "0 0 24 24",
        fill: "currentColor",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("title", { id: "sunny-title", children: "Sunny weather" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "line",
            {
              x1: "12",
              y1: "1",
              x2: "12",
              y2: "3",
              stroke: "currentColor",
              strokeWidth: "2",
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "line",
            {
              x1: "12",
              y1: "21",
              x2: "12",
              y2: "23",
              stroke: "currentColor",
              strokeWidth: "2",
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "line",
            {
              x1: "4.22",
              y1: "4.22",
              x2: "5.64",
              y2: "5.64",
              stroke: "currentColor",
              strokeWidth: "2",
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "line",
            {
              x1: "18.36",
              y1: "18.36",
              x2: "19.78",
              y2: "19.78",
              stroke: "currentColor",
              strokeWidth: "2",
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "line",
            {
              x1: "1",
              y1: "12",
              x2: "3",
              y2: "12",
              stroke: "currentColor",
              strokeWidth: "2",
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "line",
            {
              x1: "21",
              y1: "12",
              x2: "23",
              y2: "12",
              stroke: "currentColor",
              strokeWidth: "2",
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "line",
            {
              x1: "4.22",
              y1: "19.78",
              x2: "5.64",
              y2: "18.36",
              stroke: "currentColor",
              strokeWidth: "2",
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "line",
            {
              x1: "18.36",
              y1: "5.64",
              x2: "19.78",
              y2: "4.22",
              stroke: "currentColor",
              strokeWidth: "2",
              strokeLinecap: "round"
            }
          )
        ]
      }
    );
  };
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { "data-ocid": "dashboard.weather.loading_state", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-sm font-semibold", children: t("weatherWidget") }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-1/2" })
      ] })
    ] });
  }
  if (isError || !data) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { "data-ocid": "dashboard.weather.error_state", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-sm font-semibold", children: t("weatherWidget") }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Weather data unavailable" }) })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card,
    {
      className: "bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20",
      "data-ocid": "dashboard.weather.card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-sm font-semibold", children: t("weatherWidget") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: data.location })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
            conditionIcon(data.condition),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display text-3xl font-bold text-foreground", children: [
                data.temperature.toFixed(1),
                "°C"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm capitalize text-muted-foreground", children: data.description })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 rounded-lg bg-background/60 p-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Droplets, { className: "h-4 w-4 text-blue-400" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("humidity") }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium", children: [
                  data.humidity,
                  "%"
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 rounded-lg bg-background/60 p-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Wind, { className: "h-4 w-4 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("wind") }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium", children: [
                  data.windSpeed.toFixed(1),
                  " m/s"
                ] })
              ] })
            ] })
          ] }),
          data.alerts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "rounded-lg border border-destructive/30 bg-destructive/10 p-2",
              "data-ocid": "dashboard.weather.alert",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "mt-0.5 h-4 w-4 shrink-0 text-destructive" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1", children: data.alerts.map((alert) => /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: alert }, alert)) })
              ] })
            }
          )
        ] })
      ]
    }
  );
}
function CropGrowthChart({ crops }) {
  const stageOrder = [
    GrowthStage.Seedling,
    GrowthStage.Vegetative,
    GrowthStage.Flowering,
    GrowthStage.Fruiting,
    GrowthStage.Mature,
    GrowthStage.Harvested
  ];
  const data = stageOrder.map((stage) => ({
    stage: stage.toString(),
    count: crops.filter((c) => c.growthStage === stage).length
  }));
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 200, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data, margin: { top: 4, right: 8, left: -20, bottom: 0 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: "hsl(var(--border))" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      XAxis,
      {
        dataKey: "stage",
        tick: { fontSize: 10, fill: "hsl(var(--muted-foreground))" }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      YAxis,
      {
        tick: { fontSize: 10, fill: "hsl(var(--muted-foreground))" },
        allowDecimals: false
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
      Bar,
      {
        dataKey: "count",
        name: "Crops",
        fill: "hsl(var(--primary))",
        radius: [4, 4, 0, 0]
      }
    )
  ] }) });
}
const HEALTH_COLORS = {
  [HealthStatus.Healthy]: "hsl(var(--chart-3))",
  [HealthStatus.Sick]: "hsl(var(--destructive))",
  [HealthStatus.Recovering]: "hsl(var(--chart-4))",
  [HealthStatus.Deceased]: "hsl(var(--muted-foreground))"
};
function LivestockHealthPie({ data }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 200, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PieChart, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Pie,
      {
        data,
        cx: "50%",
        cy: "50%",
        innerRadius: 50,
        outerRadius: 80,
        paddingAngle: 3,
        dataKey: "value",
        children: data.map((entry) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          Cell,
          {
            fill: HEALTH_COLORS[entry.name] ?? "hsl(var(--muted-foreground))"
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
            style: { color: "hsl(var(--muted-foreground))", fontSize: 12 },
            children: value
          }
        )
      }
    )
  ] }) });
}
function buildMonthlyFinancials(transactions) {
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
    "Dec"
  ];
  const now = /* @__PURE__ */ new Date();
  const result = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1);
    return {
      month: months[d.getMonth()],
      income: 0,
      expenses: 0
    };
  });
  for (const tx of transactions) {
    const date = new Date(Number(tx.transactionDate) / 1e6);
    const monthIdx = result.findIndex(
      (r) => r.month === months[date.getMonth()]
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
  transactions
}) {
  const data = buildMonthlyFinancials(transactions);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 200, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    LineChart,
    {
      data,
      margin: { top: 4, right: 8, left: -20, bottom: 0 },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: "hsl(var(--border))" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          XAxis,
          {
            dataKey: "month",
            tick: { fontSize: 10, fill: "hsl(var(--muted-foreground))" }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { tick: { fontSize: 10, fill: "hsl(var(--muted-foreground))" } }),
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
                style: { color: "hsl(var(--muted-foreground))", fontSize: 12 },
                children: v
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Line,
          {
            type: "monotone",
            dataKey: "income",
            name: "Income",
            stroke: "hsl(var(--chart-3))",
            strokeWidth: 2,
            dot: false
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Line,
          {
            type: "monotone",
            dataKey: "expenses",
            name: "Expenses",
            stroke: "hsl(var(--destructive))",
            strokeWidth: 2,
            dot: false
          }
        )
      ]
    }
  ) });
}
function buildTaskCompletion(tasks) {
  const now = /* @__PURE__ */ new Date();
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now);
    d.setDate(d.getDate() - 6 + i);
    const label = d.toLocaleDateString("en", { weekday: "short" });
    const dayTasks = tasks.filter((t) => {
      const td = new Date(Number(t.dueDate) / 1e6);
      return td.toDateString() === d.toDateString();
    });
    return {
      day: label,
      completed: dayTasks.filter((t) => t.status === TaskStatus.Completed).length,
      pending: dayTasks.filter((t) => t.status === TaskStatus.Pending).length
    };
  });
}
function TaskCompletionChart({ tasks }) {
  const data = buildTaskCompletion(tasks);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 200, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data, margin: { top: 4, right: 8, left: -20, bottom: 0 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: "hsl(var(--border))" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      XAxis,
      {
        dataKey: "day",
        tick: { fontSize: 10, fill: "hsl(var(--muted-foreground))" }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      YAxis,
      {
        tick: { fontSize: 10, fill: "hsl(var(--muted-foreground))" },
        allowDecimals: false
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
        formatter: (v) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            style: { color: "hsl(var(--muted-foreground))", fontSize: 12 },
            children: v
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Bar,
      {
        dataKey: "completed",
        name: "Completed",
        stackId: "a",
        fill: "hsl(var(--chart-3))",
        radius: [0, 0, 0, 0]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Bar,
      {
        dataKey: "pending",
        name: "Pending",
        stackId: "a",
        fill: "hsl(var(--chart-2))",
        radius: [4, 4, 0, 0]
      }
    )
  ] }) });
}
const statusBadge = {
  [TaskStatus.Pending]: {
    label: "Pending",
    cls: "bg-yellow-500/15 text-yellow-700 dark:text-yellow-400 border-yellow-500/30"
  },
  [TaskStatus.InProgress]: {
    label: "In Progress",
    cls: "bg-blue-500/15 text-blue-700 dark:text-blue-400 border-blue-500/30"
  },
  [TaskStatus.Completed]: {
    label: "Completed",
    cls: "bg-accent/15 text-accent-foreground border-accent/30"
  }
};
const priorityDot = {
  High: "bg-destructive",
  Medium: "bg-yellow-500",
  Low: "bg-muted-foreground"
};
function RecentTasksList({ tasks }) {
  const { t } = useLanguage();
  const recent = [...tasks].sort((a, b) => Number(b.createdAt) - Number(a.createdAt)).slice(0, 5);
  if (recent.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center gap-2 py-8 text-center",
        "data-ocid": "dashboard.tasks.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-8 w-8 text-muted-foreground/40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t("noRecordsFound") })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", "data-ocid": "dashboard.tasks.list", children: recent.map((task, i) => {
    var _a;
    const badge = statusBadge[task.status] ?? statusBadge[TaskStatus.Pending];
    const dot = priorityDot[((_a = task.priority) == null ? void 0 : _a.toString()) ?? "Low"];
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "li",
      {
        className: "flex items-center gap-3 rounded-lg border border-border bg-background/40 p-3 transition-smooth hover:bg-muted/30",
        "data-ocid": `dashboard.tasks.item.${i + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `h-2 w-2 shrink-0 rounded-full ${dot}` }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-sm font-medium text-foreground", children: task.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              "Due:",
              " ",
              new Date(
                Number(task.dueDate) / 1e6
              ).toLocaleDateString()
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: `shrink-0 text-xs ${badge.cls}`,
              children: badge.label
            }
          )
        ]
      },
      task.id.toString()
    );
  }) });
}
function DashboardPage() {
  const { t } = useLanguage();
  const { profile } = useAuth();
  const statsQuery = useDashboardStats();
  const cropsQuery = useCrops();
  const tasksQuery = useTasks();
  const transactionsQuery = useTransactions();
  const farmLocation = (profile == null ? void 0 : profile.farmLocation) ?? "Kano, Nigeria";
  const stats = statsQuery.data;
  const crops = cropsQuery.data ?? [];
  const tasks = tasksQuery.data ?? [];
  const transactions = transactionsQuery.data ?? [];
  const livestockHealthData = stats ? [
    {
      name: HealthStatus.Healthy,
      value: Math.max(0, Number(stats.activeLivestock) - 2)
    },
    { name: HealthStatus.Sick, value: 1 },
    { name: HealthStatus.Recovering, value: 1 }
  ].filter((d) => d.value > 0) : [];
  const cropYieldTrend = [
    { month: "Jan", yield: 120 },
    { month: "Feb", yield: 145 },
    { month: "Mar", yield: 130 },
    { month: "Apr", yield: 170 },
    { month: "May", yield: 190 },
    { month: "Jun", yield: 210 }
  ];
  const isLoading = statsQuery.isLoading;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "dashboard.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap items-center justify-between gap-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutDashboard, { className: "h-5 w-5 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: t("dashboard") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
          t("welcomeBack"),
          ", ",
          (profile == null ? void 0 : profile.name) ?? "Farmer",
          " · ",
          farmLocation
        ] })
      ] })
    ] }) }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6",
        "data-ocid": "dashboard.stats.loading_state",
        children: Array.from({ length: 6 }, (_, i) => `stat-skeleton-${i}`).map(
          (key) => /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full" }) }) }, key)
        )
      }
    ) : statsQuery.isError ? /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { "data-ocid": "dashboard.stats.error_state", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-6 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-destructive", children: "Failed to load dashboard stats. Please refresh." }) }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6",
        "data-ocid": "dashboard.stats.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: t("totalCrops"),
              value: Number((stats == null ? void 0 : stats.totalCrops) ?? 0),
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { className: "h-5 w-5" }),
              variant: "success",
              ocid: "dashboard.stat.total_crops"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: t("activeLivestock"),
              value: Number((stats == null ? void 0 : stats.activeLivestock) ?? 0),
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-5 w-5" }),
              variant: "default",
              ocid: "dashboard.stat.active_livestock"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: t("totalInventory"),
              value: Number((stats == null ? void 0 : stats.totalInventoryItems) ?? 0),
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-5 w-5" }),
              variant: "default",
              ocid: "dashboard.stat.total_inventory"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: t("pendingTasks"),
              value: Number((stats == null ? void 0 : stats.pendingTasks) ?? 0),
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "h-5 w-5" }),
              variant: "warning",
              ocid: "dashboard.stat.pending_tasks"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: t("monthlyIncome"),
              value: `$${((stats == null ? void 0 : stats.monthlyIncome) ?? 0).toLocaleString()}`,
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "h-5 w-5" }),
              variant: "success",
              ocid: "dashboard.stat.monthly_income"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: t("monthlyExpenses"),
              value: `$${((stats == null ? void 0 : stats.monthlyExpenses) ?? 0).toLocaleString()}`,
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(PiggyBank, { className: "h-5 w-5" }),
              variant: "danger",
              ocid: "dashboard.stat.monthly_expenses"
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 lg:grid-cols-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 lg:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { "data-ocid": "dashboard.crop_yield.card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "flex items-center gap-2 text-sm font-semibold", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { className: "h-4 w-4 text-primary" }),
            "Crop Yield Trend (6 months)"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 200, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            LineChart,
            {
              data: cropYieldTrend,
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
                    tick: {
                      fontSize: 10,
                      fill: "hsl(var(--muted-foreground))"
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  YAxis,
                  {
                    tick: {
                      fontSize: 10,
                      fill: "hsl(var(--muted-foreground))"
                    }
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
                    formatter: (v) => [`${v} kg`, "Yield"]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Line,
                  {
                    type: "monotone",
                    dataKey: "yield",
                    name: "Yield (kg)",
                    stroke: "hsl(var(--primary))",
                    strokeWidth: 2.5,
                    dot: { r: 3, fill: "hsl(var(--primary))" }
                  }
                )
              ]
            }
          ) }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { "data-ocid": "dashboard.financial_trend.card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "flex items-center gap-2 text-sm font-semibold", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(PiggyBank, { className: "h-4 w-4 text-primary" }),
            t("financialSummary"),
            " — 6 Months"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: transactionsQuery.isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-[200px] w-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(FinancialTrendChart, { transactions }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { "data-ocid": "dashboard.crop_stages.card", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "flex items-center gap-2 text-sm font-semibold", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { className: "h-4 w-4 text-primary" }),
              t("cropStatus")
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: tasksQuery.isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-[200px] w-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CropGrowthChart, { crops }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { "data-ocid": "dashboard.task_completion.card", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "flex items-center gap-2 text-sm font-semibold", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4 text-primary" }),
              "Weekly Task Completion"
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: tasksQuery.isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-[200px] w-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(TaskCompletionChart, { tasks }) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(WeatherWidget, { location: farmLocation }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { "data-ocid": "dashboard.livestock_health.card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "flex items-center gap-2 text-sm font-semibold", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-4 w-4 text-primary" }),
            t("livestockInsights")
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-[200px] w-full" }) : livestockHealthData.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(LivestockHealthPie, { data: livestockHealthData }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-[200px] items-center justify-center text-sm text-muted-foreground", children: t("noData") }) })
        ] }),
        stats && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Card,
          {
            className: "bg-gradient-to-br from-primary/8 to-accent/8 border-primary/20",
            "data-ocid": "dashboard.net_profit.card",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium uppercase tracking-wider text-muted-foreground", children: t("netProfit") }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "p",
                {
                  className: `mt-1 font-display text-3xl font-bold ${stats.netProfit >= 0 ? "text-primary" : "text-destructive"}`,
                  children: [
                    stats.netProfit >= 0 ? "+" : "",
                    "$",
                    stats.netProfit.toLocaleString()
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 flex-1 overflow-hidden rounded-full bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "h-full rounded-full bg-primary transition-all duration-700",
                    style: {
                      width: stats.monthlyIncome > 0 ? `${Math.min(100, stats.netProfit / stats.monthlyIncome * 100)}%` : "0%"
                    }
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                  stats.monthlyIncome > 0 ? `${Math.round(stats.netProfit / stats.monthlyIncome * 100)}%` : "—",
                  " ",
                  "margin"
                ] })
              ] }),
              Number(stats.lowStockCount) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center gap-2 rounded-lg border border-yellow-500/30 bg-yellow-500/10 p-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-4 w-4 shrink-0 text-yellow-600 dark:text-yellow-400" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-yellow-700 dark:text-yellow-400", children: [
                  Number(stats.lowStockCount),
                  " ",
                  t("lowStock")
                ] })
              ] })
            ] })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { "data-ocid": "dashboard.recent_tasks.card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "flex flex-row items-center justify-between pb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "flex items-center gap-2 text-sm font-semibold", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "h-4 w-4 text-primary" }),
          t("recentTasks")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "text-xs", children: [
          t("completedTasks"),
          ": ",
          Number((stats == null ? void 0 : stats.completedTasks) ?? 0)
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: tasksQuery.isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "space-y-2",
          "data-ocid": "dashboard.recent_tasks.loading_state",
          children: Array.from({ length: 3 }, (_, i) => `task-skeleton-${i}`).map(
            (key) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full" }, key)
          )
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(RecentTasksList, { tasks }) })
    ] })
  ] });
}
export {
  DashboardPage as default
};
