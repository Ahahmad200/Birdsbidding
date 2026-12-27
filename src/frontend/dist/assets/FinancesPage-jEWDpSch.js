import { c as createLucideIcon, u as useLanguage, r as reactExports, j as jsxRuntimeExports, a1 as DollarSign, o as Button, T as TrendingUp, I as Input, X, p as Search, B as Badge, i as TransactionType, z as ue, y as Label, q as Select, s as SelectTrigger, t as SelectValue, v as SelectContent, w as SelectItem, k as useActor, l as useQueryClient, n as useMutation } from "./index-DdNgYHzs.js";
import { P as Plus, T as Trash2, A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction, D as Dialog, h as DialogContent, i as DialogHeader, j as DialogTitle, k as Textarea } from "./textarea-D1Ac4veT.js";
import { S as Skeleton } from "./skeleton-UKmorlJ2.js";
import { c as useTransactions, g as useFinancialSummary, h as useDeleteTransaction, R as ResponsiveContainer, C as CartesianGrid, X as XAxis, Y as YAxis, T as Tooltip, L as Legend, B as BarChart, d as Bar, i as useAddTransaction } from "./useQueries-Dm2DRYOJ.js";
import { L as LineChart, a as Line } from "./LineChart-DuSqpUCQ.js";
import { P as Pencil } from "./pencil-D8nqDIaC.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 17h6v-6", key: "t6n2it" }],
  ["path", { d: "m22 17-8.5-8.5-5 5L2 7", key: "x473p" }]
];
const TrendingDown = createLucideIcon("trending-down", __iconNode);
function getPeriodFilter(period) {
  const now = /* @__PURE__ */ new Date();
  const to = BigInt(now.getTime()) * 1000000n;
  let from;
  if (period === "week") {
    from = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1e3);
  } else if (period === "month") {
    from = new Date(now.getFullYear(), now.getMonth(), 1);
  } else {
    from = new Date(now.getFullYear(), 0, 1);
  }
  return { fromDate: BigInt(from.getTime()) * 1000000n, toDate: to };
}
function formatCurrency(n) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2
  }).format(n);
}
function formatDate(ts) {
  return new Date(Number(ts / 1000000n)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}
function tsToInputDate(ts) {
  return new Date(Number(ts / 1000000n)).toISOString().split("T")[0];
}
function inputDateToTs(dateStr) {
  return BigInt(new Date(dateStr).getTime()) * 1000000n;
}
const EXPENSE_CATEGORIES = [
  "seed",
  "fertilizer",
  "equipment",
  "labor",
  "veterinary",
  "other"
];
const INCOME_CATEGORIES = ["crop_sale", "livestock_sale", "other"];
function useUpdateTransaction() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      input
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateTransaction(id, input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["transactions"] });
      qc.invalidateQueries({ queryKey: ["financialSummary"] });
    }
  });
}
function SummaryCard({
  label,
  value,
  icon,
  variant,
  loading
}) {
  const colorMap = {
    income: "text-primary bg-primary/10",
    expense: "text-destructive bg-destructive/10",
    profit: value >= 0 ? "text-primary bg-primary/10" : "text-destructive bg-destructive/10"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-5 flex items-center gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${colorMap[variant]}`,
        children: icon
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground truncate", children: label }),
      loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "mt-1 h-6 w-28" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: `font-display text-xl font-bold ${value < 0 && variant === "profit" ? "text-destructive" : "text-foreground"}`,
          children: formatCurrency(value)
        }
      )
    ] })
  ] });
}
function buildChartData(transactions, period) {
  const map = /* @__PURE__ */ new Map();
  for (const tx of transactions) {
    const date = new Date(Number(tx.transactionDate / 1000000n));
    let key;
    if (period === "week") {
      key = date.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric"
      });
    } else if (period === "month") {
      key = date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric"
      });
    } else {
      key = date.toLocaleDateString("en-US", { month: "short" });
    }
    const cur = map.get(key) ?? { income: 0, expense: 0 };
    if (tx.transactionType === TransactionType.Income) {
      cur.income += tx.amount;
    } else {
      cur.expense += tx.amount;
    }
    map.set(key, cur);
  }
  return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b)).map(([name, v]) => ({ name, income: v.income, expense: v.expense }));
}
function buildCategoryData(transactions) {
  const map = /* @__PURE__ */ new Map();
  for (const tx of transactions) {
    if (tx.transactionType === TransactionType.Expense) {
      map.set(tx.category, (map.get(tx.category) ?? 0) + tx.amount);
    }
  }
  return Array.from(map.entries()).sort(([, a], [, b]) => b - a).map(([name, amount]) => ({ name, amount }));
}
const EMPTY_FORM = {
  transactionType: TransactionType.Income,
  amount: "",
  category: "crop_sale",
  description: "",
  transactionDate: (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
};
function TransactionDialog({ open, onClose, editTx }) {
  const { t } = useLanguage();
  const addMutation = useAddTransaction();
  const updateMutation = useUpdateTransaction();
  const [form, setForm] = reactExports.useState(
    () => editTx ? {
      transactionType: editTx.transactionType,
      amount: String(editTx.amount),
      category: editTx.category,
      description: editTx.description,
      transactionDate: tsToInputDate(editTx.transactionDate)
    } : EMPTY_FORM
  );
  const [prevEditId, setPrevEditId] = reactExports.useState(void 0);
  if ((editTx == null ? void 0 : editTx.id) !== prevEditId) {
    setPrevEditId(editTx == null ? void 0 : editTx.id);
    if (editTx) {
      setForm({
        transactionType: editTx.transactionType,
        amount: String(editTx.amount),
        category: editTx.category,
        description: editTx.description,
        transactionDate: tsToInputDate(editTx.transactionDate)
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }
  const categories = form.transactionType === TransactionType.Income ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
  function handleTypeChange(val) {
    const type = val;
    const cats = type === TransactionType.Income ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
    setForm((f) => ({ ...f, transactionType: type, category: cats[0] }));
  }
  async function handleSubmit(e) {
    e.preventDefault();
    const amount = Number.parseFloat(form.amount);
    if (!amount || amount <= 0) {
      ue.error("Please enter a valid amount greater than 0");
      return;
    }
    const payload = {
      transactionType: form.transactionType,
      amount,
      category: form.category,
      description: form.description,
      transactionDate: inputDateToTs(form.transactionDate)
    };
    try {
      if (editTx) {
        await updateMutation.mutateAsync({ id: editTx.id, input: payload });
        ue.success("Transaction updated successfully");
      } else {
        await addMutation.mutateAsync(payload);
        ue.success("Transaction added successfully");
      }
      onClose();
      setForm(EMPTY_FORM);
    } catch {
      ue.error("Failed to save transaction. Please try again.");
    }
  }
  const isPending = addMutation.isPending || updateMutation.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (o) => !o && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-md", "data-ocid": "finances.dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: editTx ? `${t("edit")} Transaction` : t("addTransaction") }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: t("transactionType") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: form.transactionType,
            onValueChange: handleTypeChange,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "finances.select.type", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: TransactionType.Income, children: t("income") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: TransactionType.Expense, children: t("expense") })
              ] })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: t("amount") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            type: "number",
            min: "0.01",
            step: "0.01",
            placeholder: "0.00",
            value: form.amount,
            onChange: (e) => setForm((f) => ({ ...f, amount: e.target.value })),
            required: true,
            "data-ocid": "finances.amount.input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: t("category") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: form.category,
            onValueChange: (v) => setForm((f) => ({ ...f, category: v })),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "finances.select.category", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: categories.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c, children: c.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()) }, c)) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: t("transactionDate") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            type: "date",
            value: form.transactionDate,
            onChange: (e) => setForm((f) => ({ ...f, transactionDate: e.target.value })),
            required: true,
            "data-ocid": "finances.date.input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: t("description") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            rows: 2,
            placeholder: "Optional notes...",
            value: form.description,
            onChange: (e) => setForm((f) => ({ ...f, description: e.target.value })),
            "data-ocid": "finances.description.textarea"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2 pt-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: onClose,
            "data-ocid": "finances.cancel_button",
            children: t("cancel")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            disabled: isPending,
            "data-ocid": "finances.submit_button",
            children: isPending ? t("loading") : t("save")
          }
        )
      ] })
    ] })
  ] }) });
}
function FinancesPage() {
  const { t } = useLanguage();
  const [period, setPeriod] = reactExports.useState("month");
  const [search, setSearch] = reactExports.useState("");
  const [dateFrom, setDateFrom] = reactExports.useState("");
  const [dateTo, setDateTo] = reactExports.useState("");
  const [dialogOpen, setDialogOpen] = reactExports.useState(false);
  const [editTx, setEditTx] = reactExports.useState(void 0);
  const [deleteTxId, setDeleteTxId] = reactExports.useState(null);
  const periodFilter = reactExports.useMemo(() => getPeriodFilter(period), [period]);
  const { data: transactions = [], isLoading: txLoading } = useTransactions();
  const { data: summary, isLoading: sumLoading } = useFinancialSummary(periodFilter);
  const deleteMutation = useDeleteTransaction();
  const filtered = reactExports.useMemo(() => {
    let list = [...transactions];
    if (dateFrom) {
      const fromTs = inputDateToTs(dateFrom);
      list = list.filter((tx) => tx.transactionDate >= fromTs);
    }
    if (dateTo) {
      const toTs = inputDateToTs(dateTo) + 86400000000000n;
      list = list.filter((tx) => tx.transactionDate <= toTs);
    }
    const q = search.toLowerCase();
    if (q) {
      list = list.filter(
        (tx) => tx.description.toLowerCase().includes(q) || tx.category.toLowerCase().includes(q)
      );
    }
    return list.sort(
      (a, b) => a.transactionDate > b.transactionDate ? -1 : 1
    );
  }, [transactions, search, dateFrom, dateTo]);
  const periodTransactions = reactExports.useMemo(() => {
    return transactions.filter(
      (tx) => tx.transactionDate >= periodFilter.fromDate && tx.transactionDate <= periodFilter.toDate
    );
  }, [transactions, periodFilter]);
  const chartData = reactExports.useMemo(
    () => buildChartData(periodTransactions, period),
    [periodTransactions, period]
  );
  const categoryData = reactExports.useMemo(
    () => buildCategoryData(periodTransactions),
    [periodTransactions]
  );
  async function handleDelete() {
    if (deleteTxId === null) return;
    try {
      await deleteMutation.mutateAsync(deleteTxId);
      ue.success("Transaction deleted");
    } catch {
      ue.error("Failed to delete transaction");
    }
    setDeleteTxId(null);
  }
  function openAdd() {
    setEditTx(void 0);
    setDialogOpen(true);
  }
  function openEdit(tx) {
    setEditTx(tx);
    setDialogOpen(true);
  }
  const PERIOD_OPTIONS = [
    { value: "week", label: "This Week" },
    { value: "month", label: "This Month" },
    { value: "year", label: "This Year" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "finances.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "h-5 w-5 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: t("finances") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex rounded-lg border border-border bg-card overflow-hidden",
            "data-ocid": "finances.period.tab",
            children: PERIOD_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setPeriod(opt.value),
                "data-ocid": `finances.period.${opt.value}`,
                className: `px-3 py-1.5 text-sm font-medium transition-smooth ${period === opt.value ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground hover:bg-muted"}`,
                children: opt.label
              },
              opt.value
            ))
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: openAdd, "data-ocid": "finances.add_button", size: "sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "mr-1.5 h-4 w-4" }),
          t("addTransaction")
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-4 sm:grid-cols-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SummaryCard,
        {
          label: t("monthlyIncome"),
          value: (summary == null ? void 0 : summary.totalIncome) ?? 0,
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-5 w-5" }),
          variant: "income",
          loading: sumLoading
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SummaryCard,
        {
          label: t("monthlyExpenses"),
          value: (summary == null ? void 0 : summary.totalExpenses) ?? 0,
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { className: "h-5 w-5" }),
          variant: "expense",
          loading: sumLoading
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SummaryCard,
        {
          label: t("netProfit"),
          value: (summary == null ? void 0 : summary.netProfit) ?? 0,
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "h-5 w-5" }),
          variant: "profit",
          loading: sumLoading
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-4 lg:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-4 font-display font-semibold text-foreground", children: "Income vs Expenses Over Time" }),
        txLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-56 w-full rounded-lg" }) : chartData.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-56 items-center justify-center text-muted-foreground text-sm", children: "No data for selected period" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 220, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          LineChart,
          {
            data: chartData,
            margin: { top: 4, right: 16, left: 0, bottom: 0 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                CartesianGrid,
                {
                  strokeDasharray: "3 3",
                  className: "stroke-border"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                XAxis,
                {
                  dataKey: "name",
                  tick: { fontSize: 11 },
                  className: "fill-muted-foreground"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                YAxis,
                {
                  tick: { fontSize: 11 },
                  className: "fill-muted-foreground"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Tooltip,
                {
                  contentStyle: {
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: 12
                  },
                  formatter: (value) => formatCurrency(value)
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Legend, {}),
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
                  dataKey: "expense",
                  name: "Expense",
                  stroke: "hsl(var(--destructive))",
                  strokeWidth: 2,
                  dot: false
                }
              )
            ]
          }
        ) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-4 font-display font-semibold text-foreground", children: "Expense Breakdown by Category" }),
        txLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-56 w-full rounded-lg" }) : categoryData.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-56 items-center justify-center text-muted-foreground text-sm", children: "No expense data for selected period" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 220, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          BarChart,
          {
            data: categoryData,
            margin: { top: 4, right: 16, left: 0, bottom: 0 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                CartesianGrid,
                {
                  strokeDasharray: "3 3",
                  className: "stroke-border"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                XAxis,
                {
                  dataKey: "name",
                  tick: { fontSize: 10 },
                  className: "fill-muted-foreground",
                  tickFormatter: (v) => v.replace(/_/g, " ")
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                YAxis,
                {
                  tick: { fontSize: 11 },
                  className: "fill-muted-foreground"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Tooltip,
                {
                  contentStyle: {
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: 12
                  },
                  formatter: (value) => formatCurrency(value),
                  labelFormatter: (v) => v.replace(/_/g, " ")
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Bar,
                {
                  dataKey: "amount",
                  name: "Amount",
                  fill: "hsl(var(--chart-1))",
                  radius: [4, 4, 0, 0]
                }
              )
            ]
          }
        ) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground", children: "Transactions" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 sm:flex-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "date",
                value: dateFrom,
                onChange: (e) => setDateFrom(e.target.value),
                className: "h-8 text-xs w-36",
                placeholder: "From",
                "data-ocid": "finances.date_from.input"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "–" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "date",
                value: dateTo,
                onChange: (e) => setDateTo(e.target.value),
                className: "h-8 text-xs w-36",
                placeholder: "To",
                "data-ocid": "finances.date_to.input"
              }
            ),
            (dateFrom || dateTo) && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => {
                  setDateFrom("");
                  setDateTo("");
                },
                className: "text-muted-foreground hover:text-foreground",
                "aria-label": "Clear date filter",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                className: "h-8 pl-8 text-sm w-48",
                placeholder: t("search"),
                value: search,
                onChange: (e) => setSearch(e.target.value),
                "data-ocid": "finances.search_input"
              }
            )
          ] })
        ] })
      ] }),
      txLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 space-y-3", "data-ocid": "finances.loading_state", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full rounded-lg" }, i)) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center justify-center gap-3 py-16 text-center",
          "data-ocid": "finances.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-14 w-14 items-center justify-center rounded-full bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "h-6 w-6 text-muted-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: t("noRecordsFound") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                size: "sm",
                onClick: openAdd,
                "data-ocid": "finances.empty_add_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "mr-1.5 h-4 w-4" }),
                  t("addTransaction")
                ]
              }
            )
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/40 text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left font-medium", children: t("transactionDate") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left font-medium", children: t("transactionType") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left font-medium", children: t("category") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left font-medium", children: t("description") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right font-medium", children: t("amount") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-center font-medium", children: t("actions") })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filtered.map((tx, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "border-b border-border/50 hover:bg-muted/20 transition-smooth",
            "data-ocid": `finances.item.${idx + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground whitespace-nowrap", children: formatDate(tx.transactionDate) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: tx.transactionType === TransactionType.Income ? "default" : "destructive",
                  className: "text-xs",
                  children: tx.transactionType === TransactionType.Income ? t("income") : t("expense")
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 capitalize text-foreground", children: tx.category.replace(/_/g, " ") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "max-w-xs px-4 py-3 text-muted-foreground truncate", children: tx.description || "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "td",
                {
                  className: `px-4 py-3 text-right font-semibold tabular-nums ${tx.transactionType === TransactionType.Income ? "text-primary" : "text-destructive"}`,
                  children: [
                    tx.transactionType === TransactionType.Income ? "+" : "-",
                    formatCurrency(tx.amount)
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "ghost",
                    size: "icon",
                    className: "h-7 w-7",
                    onClick: () => openEdit(tx),
                    "aria-label": "Edit transaction",
                    "data-ocid": `finances.edit_button.${idx + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "h-3.5 w-3.5" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "ghost",
                    size: "icon",
                    className: "h-7 w-7 text-destructive hover:text-destructive",
                    onClick: () => setDeleteTxId(tx.id),
                    "aria-label": "Delete transaction",
                    "data-ocid": `finances.delete_button.${idx + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
                  }
                )
              ] }) })
            ]
          },
          String(tx.id)
        )) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      TransactionDialog,
      {
        open: dialogOpen,
        onClose: () => {
          setDialogOpen(false);
          setEditTx(void 0);
        },
        editTx
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: deleteTxId !== null,
        onOpenChange: (o) => !o && setDeleteTxId(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "finances.delete.dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: t("confirmDelete") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { children: t("areYouSure") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "finances.delete.cancel_button", children: t("cancel") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: handleDelete,
                className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                "data-ocid": "finances.delete.confirm_button",
                children: deleteMutation.isPending ? t("loading") : t("delete")
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
export {
  FinancesPage as default
};
