import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  DollarSign,
  Pencil,
  Plus,
  Search,
  Trash2,
  TrendingDown,
  TrendingUp,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toast } from "sonner";
import { TransactionType } from "../backend";
import { useLanguage } from "../hooks/useLanguage";
import {
  useAddTransaction,
  useDeleteTransaction,
  useFinancialSummary,
  useTransactions,
} from "../hooks/useQueries";
import { useActor } from "../lib/backend";
import type {
  AddTransactionInput,
  PeriodFilter,
  TransactionView,
  UpdateTransactionInput,
} from "../types";

// ─── Types ────────────────────────────────────────────────────────────────────

type PeriodOption = "week" | "month" | "year";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getPeriodFilter(period: PeriodOption): PeriodFilter {
  const now = new Date();
  const to = BigInt(now.getTime()) * 1_000_000n;
  let from: Date;
  if (period === "week") {
    from = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  } else if (period === "month") {
    from = new Date(now.getFullYear(), now.getMonth(), 1);
  } else {
    from = new Date(now.getFullYear(), 0, 1);
  }
  return { fromDate: BigInt(from.getTime()) * 1_000_000n, toDate: to };
}

function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(n);
}

function formatDate(ts: bigint) {
  return new Date(Number(ts / 1_000_000n)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function tsToInputDate(ts: bigint): string {
  return new Date(Number(ts / 1_000_000n)).toISOString().split("T")[0];
}

function inputDateToTs(dateStr: string): bigint {
  return BigInt(new Date(dateStr).getTime()) * 1_000_000n;
}

// ─── Expense categories ───────────────────────────────────────────────────────

const EXPENSE_CATEGORIES = [
  "seed",
  "fertilizer",
  "equipment",
  "labor",
  "veterinary",
  "other",
];
const INCOME_CATEGORIES = ["crop_sale", "livestock_sale", "other"];

// ─── useUpdateTransaction hook (local) ────────────────────────────────────────

function useUpdateTransaction() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      input,
    }: { id: bigint; input: UpdateTransactionInput }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateTransaction(id, input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["transactions"] });
      qc.invalidateQueries({ queryKey: ["financialSummary"] });
    },
  });
}

// ─── Summary Card ─────────────────────────────────────────────────────────────

interface SummaryCardProps {
  label: string;
  value: number;
  icon: React.ReactNode;
  variant: "income" | "expense" | "profit";
  loading?: boolean;
}

function SummaryCard({
  label,
  value,
  icon,
  variant,
  loading,
}: SummaryCardProps) {
  const colorMap = {
    income: "text-primary bg-primary/10",
    expense: "text-destructive bg-destructive/10",
    profit:
      value >= 0
        ? "text-primary bg-primary/10"
        : "text-destructive bg-destructive/10",
  };
  return (
    <div className="rounded-xl border border-border bg-card p-5 flex items-center gap-4">
      <div
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${colorMap[variant]}`}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-sm text-muted-foreground truncate">{label}</p>
        {loading ? (
          <Skeleton className="mt-1 h-6 w-28" />
        ) : (
          <p
            className={`font-display text-xl font-bold ${value < 0 && variant === "profit" ? "text-destructive" : "text-foreground"}`}
          >
            {formatCurrency(value)}
          </p>
        )}
      </div>
    </div>
  );
}

// ─── Charts helpers ───────────────────────────────────────────────────────────

interface ChartDataPoint {
  name: string;
  income: number;
  expense: number;
}

interface CategoryDataPoint {
  name: string;
  amount: number;
}

function buildChartData(
  transactions: TransactionView[],
  period: PeriodOption,
): ChartDataPoint[] {
  const map = new Map<string, { income: number; expense: number }>();

  for (const tx of transactions) {
    const date = new Date(Number(tx.transactionDate / 1_000_000n));
    let key: string;
    if (period === "week") {
      key = date.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      });
    } else if (period === "month") {
      key = date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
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

  return Array.from(map.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, v]) => ({ name, income: v.income, expense: v.expense }));
}

function buildCategoryData(
  transactions: TransactionView[],
): CategoryDataPoint[] {
  const map = new Map<string, number>();
  for (const tx of transactions) {
    if (tx.transactionType === TransactionType.Expense) {
      map.set(tx.category, (map.get(tx.category) ?? 0) + tx.amount);
    }
  }
  return Array.from(map.entries())
    .sort(([, a], [, b]) => b - a)
    .map(([name, amount]) => ({ name, amount }));
}

// ─── Transaction Form ─────────────────────────────────────────────────────────

interface TxFormState {
  transactionType: TransactionType;
  amount: string;
  category: string;
  description: string;
  transactionDate: string;
}

const EMPTY_FORM: TxFormState = {
  transactionType: TransactionType.Income,
  amount: "",
  category: "crop_sale",
  description: "",
  transactionDate: new Date().toISOString().split("T")[0],
};

interface TransactionDialogProps {
  open: boolean;
  onClose: () => void;
  editTx?: TransactionView;
}

function TransactionDialog({ open, onClose, editTx }: TransactionDialogProps) {
  const { t } = useLanguage();
  const addMutation = useAddTransaction();
  const updateMutation = useUpdateTransaction();

  const [form, setForm] = useState<TxFormState>(() =>
    editTx
      ? {
          transactionType: editTx.transactionType,
          amount: String(editTx.amount),
          category: editTx.category,
          description: editTx.description,
          transactionDate: tsToInputDate(editTx.transactionDate),
        }
      : EMPTY_FORM,
  );

  // Sync when editTx changes
  const [prevEditId, setPrevEditId] = useState<bigint | undefined>(undefined);
  if (editTx?.id !== prevEditId) {
    setPrevEditId(editTx?.id);
    if (editTx) {
      setForm({
        transactionType: editTx.transactionType,
        amount: String(editTx.amount),
        category: editTx.category,
        description: editTx.description,
        transactionDate: tsToInputDate(editTx.transactionDate),
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }

  const categories =
    form.transactionType === TransactionType.Income
      ? INCOME_CATEGORIES
      : EXPENSE_CATEGORIES;

  function handleTypeChange(val: string) {
    const type = val as TransactionType;
    const cats =
      type === TransactionType.Income ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
    setForm((f) => ({ ...f, transactionType: type, category: cats[0] }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const amount = Number.parseFloat(form.amount);
    if (!amount || amount <= 0) {
      toast.error("Please enter a valid amount greater than 0");
      return;
    }

    const payload = {
      transactionType: form.transactionType,
      amount,
      category: form.category,
      description: form.description,
      transactionDate: inputDateToTs(form.transactionDate),
    };

    try {
      if (editTx) {
        await updateMutation.mutateAsync({ id: editTx.id, input: payload });
        toast.success("Transaction updated successfully");
      } else {
        await addMutation.mutateAsync(payload as AddTransactionInput);
        toast.success("Transaction added successfully");
      }
      onClose();
      setForm(EMPTY_FORM);
    } catch {
      toast.error("Failed to save transaction. Please try again.");
    }
  }

  const isPending = addMutation.isPending || updateMutation.isPending;

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-md" data-ocid="finances.dialog">
        <DialogHeader>
          <DialogTitle>
            {editTx ? `${t("edit")} Transaction` : t("addTransaction")}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Transaction Type */}
          <div className="space-y-1.5">
            <Label>{t("transactionType")}</Label>
            <Select
              value={form.transactionType}
              onValueChange={handleTypeChange}
            >
              <SelectTrigger data-ocid="finances.select.type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={TransactionType.Income}>
                  {t("income")}
                </SelectItem>
                <SelectItem value={TransactionType.Expense}>
                  {t("expense")}
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Amount */}
          <div className="space-y-1.5">
            <Label>{t("amount")}</Label>
            <Input
              type="number"
              min="0.01"
              step="0.01"
              placeholder="0.00"
              value={form.amount}
              onChange={(e) =>
                setForm((f) => ({ ...f, amount: e.target.value }))
              }
              required
              data-ocid="finances.amount.input"
            />
          </div>

          {/* Category */}
          <div className="space-y-1.5">
            <Label>{t("category")}</Label>
            <Select
              value={form.category}
              onValueChange={(v) => setForm((f) => ({ ...f, category: v }))}
            >
              <SelectTrigger data-ocid="finances.select.category">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c
                      .replace(/_/g, " ")
                      .replace(/\b\w/g, (l) => l.toUpperCase())}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Date */}
          <div className="space-y-1.5">
            <Label>{t("transactionDate")}</Label>
            <Input
              type="date"
              value={form.transactionDate}
              onChange={(e) =>
                setForm((f) => ({ ...f, transactionDate: e.target.value }))
              }
              required
              data-ocid="finances.date.input"
            />
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <Label>{t("description")}</Label>
            <Textarea
              rows={2}
              placeholder="Optional notes..."
              value={form.description}
              onChange={(e) =>
                setForm((f) => ({ ...f, description: e.target.value }))
              }
              data-ocid="finances.description.textarea"
            />
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              data-ocid="finances.cancel_button"
            >
              {t("cancel")}
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              data-ocid="finances.submit_button"
            >
              {isPending ? t("loading") : t("save")}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function FinancesPage() {
  const { t } = useLanguage();
  const [period, setPeriod] = useState<PeriodOption>("month");
  const [search, setSearch] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editTx, setEditTx] = useState<TransactionView | undefined>(undefined);
  const [deleteTxId, setDeleteTxId] = useState<bigint | null>(null);

  const periodFilter = useMemo(() => getPeriodFilter(period), [period]);
  const { data: transactions = [], isLoading: txLoading } = useTransactions();
  const { data: summary, isLoading: sumLoading } =
    useFinancialSummary(periodFilter);
  const deleteMutation = useDeleteTransaction();

  // Filter transactions
  const filtered = useMemo(() => {
    let list = [...transactions];

    // Date-range filter
    if (dateFrom) {
      const fromTs = inputDateToTs(dateFrom);
      list = list.filter((tx) => tx.transactionDate >= fromTs);
    }
    if (dateTo) {
      const toTs = inputDateToTs(dateTo) + 86_400_000_000_000n; // include end of day
      list = list.filter((tx) => tx.transactionDate <= toTs);
    }

    // Search filter
    const q = search.toLowerCase();
    if (q) {
      list = list.filter(
        (tx) =>
          tx.description.toLowerCase().includes(q) ||
          tx.category.toLowerCase().includes(q),
      );
    }

    // Sort newest first
    return list.sort((a, b) =>
      a.transactionDate > b.transactionDate ? -1 : 1,
    );
  }, [transactions, search, dateFrom, dateTo]);

  // Filter transactions for current period for charts
  const periodTransactions = useMemo(() => {
    return transactions.filter(
      (tx) =>
        tx.transactionDate >= periodFilter.fromDate &&
        tx.transactionDate <= periodFilter.toDate,
    );
  }, [transactions, periodFilter]);

  const chartData = useMemo(
    () => buildChartData(periodTransactions, period),
    [periodTransactions, period],
  );
  const categoryData = useMemo(
    () => buildCategoryData(periodTransactions),
    [periodTransactions],
  );

  async function handleDelete() {
    if (deleteTxId === null) return;
    try {
      await deleteMutation.mutateAsync(deleteTxId);
      toast.success("Transaction deleted");
    } catch {
      toast.error("Failed to delete transaction");
    }
    setDeleteTxId(null);
  }

  function openAdd() {
    setEditTx(undefined);
    setDialogOpen(true);
  }

  function openEdit(tx: TransactionView) {
    setEditTx(tx);
    setDialogOpen(true);
  }

  const PERIOD_OPTIONS: { value: PeriodOption; label: string }[] = [
    { value: "week", label: "This Week" },
    { value: "month", label: "This Month" },
    { value: "year", label: "This Year" },
  ];

  return (
    <div className="space-y-6" data-ocid="finances.page">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
            <DollarSign className="h-5 w-5 text-primary" />
          </div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            {t("finances")}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          {/* Period selector */}
          <div
            className="flex rounded-lg border border-border bg-card overflow-hidden"
            data-ocid="finances.period.tab"
          >
            {PERIOD_OPTIONS.map((opt) => (
              <button
                type="button"
                key={opt.value}
                onClick={() => setPeriod(opt.value)}
                data-ocid={`finances.period.${opt.value}`}
                className={`px-3 py-1.5 text-sm font-medium transition-smooth ${
                  period === opt.value
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <Button onClick={openAdd} data-ocid="finances.add_button" size="sm">
            <Plus className="mr-1.5 h-4 w-4" />
            {t("addTransaction")}
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SummaryCard
          label={t("monthlyIncome")}
          value={summary?.totalIncome ?? 0}
          icon={<TrendingUp className="h-5 w-5" />}
          variant="income"
          loading={sumLoading}
        />
        <SummaryCard
          label={t("monthlyExpenses")}
          value={summary?.totalExpenses ?? 0}
          icon={<TrendingDown className="h-5 w-5" />}
          variant="expense"
          loading={sumLoading}
        />
        <SummaryCard
          label={t("netProfit")}
          value={summary?.netProfit ?? 0}
          icon={<DollarSign className="h-5 w-5" />}
          variant="profit"
          loading={sumLoading}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Income vs Expense Line Chart */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h2 className="mb-4 font-display font-semibold text-foreground">
            Income vs Expenses Over Time
          </h2>
          {txLoading ? (
            <Skeleton className="h-56 w-full rounded-lg" />
          ) : chartData.length === 0 ? (
            <div className="flex h-56 items-center justify-center text-muted-foreground text-sm">
              No data for selected period
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <LineChart
                data={chartData}
                margin={{ top: 4, right: 16, left: 0, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  className="stroke-border"
                />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 11 }}
                  className="fill-muted-foreground"
                />
                <YAxis
                  tick={{ fontSize: 11 }}
                  className="fill-muted-foreground"
                />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: 12,
                  }}
                  formatter={(value: number) => formatCurrency(value)}
                />
                <Legend />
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
                  dataKey="expense"
                  name="Expense"
                  stroke="hsl(var(--destructive))"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Expense Breakdown Bar Chart */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h2 className="mb-4 font-display font-semibold text-foreground">
            Expense Breakdown by Category
          </h2>
          {txLoading ? (
            <Skeleton className="h-56 w-full rounded-lg" />
          ) : categoryData.length === 0 ? (
            <div className="flex h-56 items-center justify-center text-muted-foreground text-sm">
              No expense data for selected period
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart
                data={categoryData}
                margin={{ top: 4, right: 16, left: 0, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  className="stroke-border"
                />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 10 }}
                  className="fill-muted-foreground"
                  tickFormatter={(v: string) => v.replace(/_/g, " ")}
                />
                <YAxis
                  tick={{ fontSize: 11 }}
                  className="fill-muted-foreground"
                />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: 12,
                  }}
                  formatter={(value: number) => formatCurrency(value)}
                  labelFormatter={(v: string) => v.replace(/_/g, " ")}
                />
                <Bar
                  dataKey="amount"
                  name="Amount"
                  fill="hsl(var(--chart-1))"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Transactions Table */}
      <div className="rounded-xl border border-border bg-card">
        {/* Table Header / Filters */}
        <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-display font-semibold text-foreground">
            Transactions
          </h2>
          <div className="flex flex-col gap-2 sm:flex-row">
            {/* Date range */}
            <div className="flex items-center gap-1.5">
              <Input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="h-8 text-xs w-36"
                placeholder="From"
                data-ocid="finances.date_from.input"
              />
              <span className="text-muted-foreground text-xs">–</span>
              <Input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="h-8 text-xs w-36"
                placeholder="To"
                data-ocid="finances.date_to.input"
              />
              {(dateFrom || dateTo) && (
                <button
                  type="button"
                  onClick={() => {
                    setDateFrom("");
                    setDateTo("");
                  }}
                  className="text-muted-foreground hover:text-foreground"
                  aria-label="Clear date filter"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                className="h-8 pl-8 text-sm w-48"
                placeholder={t("search")}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                data-ocid="finances.search_input"
              />
            </div>
          </div>
        </div>

        {/* Table */}
        {txLoading ? (
          <div className="p-4 space-y-3" data-ocid="finances.loading_state">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-12 w-full rounded-lg" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center gap-3 py-16 text-center"
            data-ocid="finances.empty_state"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted">
              <DollarSign className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">{t("noRecordsFound")}</p>
            <Button
              variant="outline"
              size="sm"
              onClick={openAdd}
              data-ocid="finances.empty_add_button"
            >
              <Plus className="mr-1.5 h-4 w-4" />
              {t("addTransaction")}
            </Button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40 text-muted-foreground">
                  <th className="px-4 py-3 text-left font-medium">
                    {t("transactionDate")}
                  </th>
                  <th className="px-4 py-3 text-left font-medium">
                    {t("transactionType")}
                  </th>
                  <th className="px-4 py-3 text-left font-medium">
                    {t("category")}
                  </th>
                  <th className="px-4 py-3 text-left font-medium">
                    {t("description")}
                  </th>
                  <th className="px-4 py-3 text-right font-medium">
                    {t("amount")}
                  </th>
                  <th className="px-4 py-3 text-center font-medium">
                    {t("actions")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((tx, idx) => (
                  <tr
                    key={String(tx.id)}
                    className="border-b border-border/50 hover:bg-muted/20 transition-smooth"
                    data-ocid={`finances.item.${idx + 1}`}
                  >
                    <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                      {formatDate(tx.transactionDate)}
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        variant={
                          tx.transactionType === TransactionType.Income
                            ? "default"
                            : "destructive"
                        }
                        className="text-xs"
                      >
                        {tx.transactionType === TransactionType.Income
                          ? t("income")
                          : t("expense")}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 capitalize text-foreground">
                      {tx.category.replace(/_/g, " ")}
                    </td>
                    <td className="max-w-xs px-4 py-3 text-muted-foreground truncate">
                      {tx.description || "—"}
                    </td>
                    <td
                      className={`px-4 py-3 text-right font-semibold tabular-nums ${
                        tx.transactionType === TransactionType.Income
                          ? "text-primary"
                          : "text-destructive"
                      }`}
                    >
                      {tx.transactionType === TransactionType.Income
                        ? "+"
                        : "-"}
                      {formatCurrency(tx.amount)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7"
                          onClick={() => openEdit(tx)}
                          aria-label="Edit transaction"
                          data-ocid={`finances.edit_button.${idx + 1}`}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-destructive hover:text-destructive"
                          onClick={() => setDeleteTxId(tx.id)}
                          aria-label="Delete transaction"
                          data-ocid={`finances.delete_button.${idx + 1}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add/Edit Dialog */}
      <TransactionDialog
        open={dialogOpen}
        onClose={() => {
          setDialogOpen(false);
          setEditTx(undefined);
        }}
        editTx={editTx}
      />

      {/* Delete Confirm */}
      <AlertDialog
        open={deleteTxId !== null}
        onOpenChange={(o) => !o && setDeleteTxId(null)}
      >
        <AlertDialogContent data-ocid="finances.delete.dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>{t("confirmDelete")}</AlertDialogTitle>
            <AlertDialogDescription>{t("areYouSure")}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="finances.delete.cancel_button">
              {t("cancel")}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="finances.delete.confirm_button"
            >
              {deleteMutation.isPending ? t("loading") : t("delete")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
