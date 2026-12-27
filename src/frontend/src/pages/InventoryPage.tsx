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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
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
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  AlertTriangle,
  ChevronDown,
  Edit2,
  History,
  Minus,
  Package,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { ChangeType, ItemCategory } from "../backend";
import { useLanguage } from "../hooks/useLanguage";
import { useActor } from "../lib/backend";
import type { TranslationKey } from "../lib/i18n";
import type {
  AddInventoryItemInput,
  InventoryHistory,
  InventoryItemView,
  RecordInventoryChangeInput,
  UpdateInventoryItemInput,
} from "../types";

type StockFilter = "all" | "low" | "ok";

const CATEGORY_KEYS: Record<
  ItemCategory,
  "seeds" | "fertilizer" | "tools" | "equipment" | "other"
> = {
  [ItemCategory.Seeds]: "seeds",
  [ItemCategory.Fertilizer]: "fertilizer",
  [ItemCategory.Tools]: "tools",
  [ItemCategory.Equipment]: "equipment",
  [ItemCategory.Other]: "other",
};

const CATEGORY_COLORS: Record<ItemCategory, string> = {
  [ItemCategory.Seeds]: "bg-accent/20 text-accent-foreground border-accent/30",
  [ItemCategory.Fertilizer]: "bg-primary/15 text-primary border-primary/30",
  [ItemCategory.Tools]: "bg-muted text-muted-foreground border-border",
  [ItemCategory.Equipment]:
    "bg-secondary text-secondary-foreground border-border",
  [ItemCategory.Other]: "bg-card text-foreground border-border",
};

function formatTimestamp(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString();
}

// ---- Item Form ----
interface ItemFormProps {
  initial?: InventoryItemView | null;
  onSubmit: (data: AddInventoryItemInput) => void;
  onClose: () => void;
  loading: boolean;
  t: (k: TranslationKey) => string;
}

function ItemForm({ initial, onSubmit, onClose, loading, t }: ItemFormProps) {
  const [name, setName] = useState(initial?.name ?? "");
  const [quantity, setQuantity] = useState(String(initial?.quantity ?? ""));
  const [unit, setUnit] = useState(initial?.unit ?? "");
  const [category, setCategory] = useState<ItemCategory>(
    initial?.category ?? ItemCategory.Seeds,
  );
  const [minimumThreshold, setMinimumThreshold] = useState(
    String(initial?.minimumThreshold ?? ""),
  );
  const [notes, setNotes] = useState(initial?.notes ?? "");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit({
      name: name.trim(),
      quantity: Number.parseFloat(quantity) || 0,
      unit: unit.trim(),
      category,
      minimumThreshold: Number.parseFloat(minimumThreshold) || 0,
      notes: notes.trim(),
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Label htmlFor="inv-name">{t("name")}</Label>
          <Input
            id="inv-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="mt-1"
            data-ocid="inventory.form.name_input"
          />
        </div>
        <div>
          <Label htmlFor="inv-qty">{t("quantity")}</Label>
          <Input
            id="inv-qty"
            type="number"
            min="0"
            step="0.01"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            required
            className="mt-1"
            data-ocid="inventory.form.quantity_input"
          />
        </div>
        <div>
          <Label htmlFor="inv-unit">{t("unit")}</Label>
          <Input
            id="inv-unit"
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            placeholder="kg, bags, pcs…"
            required
            className="mt-1"
            data-ocid="inventory.form.unit_input"
          />
        </div>
        <div>
          <Label htmlFor="inv-cat">{t("category")}</Label>
          <Select
            value={category}
            onValueChange={(v) => setCategory(v as ItemCategory)}
          >
            <SelectTrigger
              id="inv-cat"
              className="mt-1"
              data-ocid="inventory.form.category_select"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.values(ItemCategory).map((c) => (
                <SelectItem key={c} value={c}>
                  {t(CATEGORY_KEYS[c])}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="inv-min">{t("minimumThreshold")}</Label>
          <Input
            id="inv-min"
            type="number"
            min="0"
            step="0.01"
            value={minimumThreshold}
            onChange={(e) => setMinimumThreshold(e.target.value)}
            required
            className="mt-1"
            data-ocid="inventory.form.threshold_input"
          />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="inv-notes">{t("notes")}</Label>
          <Textarea
            id="inv-notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={2}
            className="mt-1"
            data-ocid="inventory.form.notes_textarea"
          />
        </div>
      </div>
      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
          data-ocid="inventory.form.cancel_button"
        >
          {t("cancel")}
        </Button>
        <Button
          type="submit"
          disabled={loading}
          data-ocid="inventory.form.submit_button"
        >
          {loading ? t("loading") : t("save")}
        </Button>
      </DialogFooter>
    </form>
  );
}

// ---- Record Change Form ----
interface ChangeFormProps {
  item: InventoryItemView;
  onSubmit: (data: RecordInventoryChangeInput) => void;
  onClose: () => void;
  loading: boolean;
  t: (k: TranslationKey) => string;
}

function ChangeForm({ item, onSubmit, onClose, loading, t }: ChangeFormProps) {
  const [changeType, setChangeType] = useState<ChangeType>(ChangeType.Restock);
  const [changeAmount, setChangeAmount] = useState("");
  const [notes, setNotes] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit({
      itemId: item.id,
      changeType,
      changeAmount: Number.parseFloat(changeAmount) || 0,
      notes: notes.trim(),
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="rounded-lg border border-border bg-muted/40 px-4 py-3">
        <p className="text-sm font-medium text-foreground">{item.name}</p>
        <p className="text-xs text-muted-foreground">
          {t("quantity")}: {item.quantity} {item.unit}
        </p>
      </div>
      <div>
        <Label>{t("changeType")}</Label>
        <div className="mt-1 flex gap-2">
          <Button
            type="button"
            variant={changeType === ChangeType.Restock ? "default" : "outline"}
            size="sm"
            className="flex-1 gap-2"
            onClick={() => setChangeType(ChangeType.Restock)}
            data-ocid="inventory.change.restock_toggle"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            {t("restock")}
          </Button>
          <Button
            type="button"
            variant={changeType === ChangeType.Usage ? "default" : "outline"}
            size="sm"
            className="flex-1 gap-2"
            onClick={() => setChangeType(ChangeType.Usage)}
            data-ocid="inventory.change.usage_toggle"
          >
            <Minus className="h-3.5 w-3.5" />
            {t("usage")}
          </Button>
        </div>
      </div>
      <div>
        <Label htmlFor="change-amt">{t("amount")}</Label>
        <Input
          id="change-amt"
          type="number"
          min="0.01"
          step="0.01"
          value={changeAmount}
          onChange={(e) => setChangeAmount(e.target.value)}
          required
          className="mt-1"
          data-ocid="inventory.change.amount_input"
        />
      </div>
      <div>
        <Label htmlFor="change-notes">{t("notes")}</Label>
        <Textarea
          id="change-notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={2}
          className="mt-1"
          data-ocid="inventory.change.notes_textarea"
        />
      </div>
      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
          data-ocid="inventory.change.cancel_button"
        >
          {t("cancel")}
        </Button>
        <Button
          type="submit"
          disabled={loading}
          data-ocid="inventory.change.submit_button"
        >
          {loading ? t("loading") : t("save")}
        </Button>
      </DialogFooter>
    </form>
  );
}

// ---- History Panel ----
interface HistoryPanelProps {
  item: InventoryItemView;
  onClose: () => void;
  t: (k: TranslationKey) => string;
  actor: ReturnType<typeof useActor>["actor"];
}

function HistoryPanel({ item, onClose, t, actor }: HistoryPanelProps) {
  const { data: history = [], isLoading } = useQuery<InventoryHistory[]>({
    queryKey: ["inventoryHistory", item.id.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listInventoryHistory(item.id);
    },
    enabled: !!actor,
  });

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-border bg-muted/40 px-4 py-3">
        <p className="text-sm font-medium text-foreground">{item.name}</p>
        <p className="text-xs text-muted-foreground">
          {t("quantity")}: {item.quantity} {item.unit}
        </p>
      </div>
      <div className="max-h-80 overflow-y-auto space-y-2 pr-1">
        {isLoading ? (
          ["s1", "s2", "s3", "s4"].map((sk) => (
            <Skeleton key={sk} className="h-14 w-full rounded-lg" />
          ))
        ) : history.length === 0 ? (
          <div
            className="rounded-lg border border-border bg-card py-8 text-center"
            data-ocid="inventory.history.empty_state"
          >
            <History className="mx-auto mb-2 h-8 w-8 text-muted-foreground/50" />
            <p className="text-sm text-muted-foreground">
              {t("noRecordsFound")}
            </p>
          </div>
        ) : (
          [...history]
            .sort((a, b) => Number(b.recordedAt - a.recordedAt))
            .map((h, i) => (
              <div
                key={h.id.toString()}
                className="flex items-start justify-between rounded-lg border border-border bg-card px-4 py-3"
                data-ocid={`inventory.history.item.${i + 1}`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${h.changeType === ChangeType.Restock ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"}`}
                  >
                    {h.changeType === ChangeType.Restock ? (
                      <RefreshCw className="h-3.5 w-3.5" />
                    ) : (
                      <Minus className="h-3.5 w-3.5" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {h.changeType === ChangeType.Restock ? "+" : "-"}
                      {h.changeAmount} {item.unit}
                    </p>
                    {h.notes && (
                      <p className="text-xs text-muted-foreground">{h.notes}</p>
                    )}
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">
                  {formatTimestamp(h.recordedAt)}
                </span>
              </div>
            ))
        )}
      </div>
      <DialogFooter>
        <Button
          variant="outline"
          onClick={onClose}
          data-ocid="inventory.history.close_button"
        >
          {t("cancel")}
        </Button>
      </DialogFooter>
    </div>
  );
}

// ---- Main Page ----
export default function InventoryPage() {
  const { t } = useLanguage();
  const { actor, isFetching } = useActor();
  const queryClient = useQueryClient();

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<ItemCategory | "all">(
    "all",
  );
  const [stockFilter, setStockFilter] = useState<StockFilter>("all");

  const [showItemForm, setShowItemForm] = useState(false);
  const [editItem, setEditItem] = useState<InventoryItemView | null>(null);
  const [deleteItem, setDeleteItem] = useState<InventoryItemView | null>(null);
  const [changeItem, setChangeItem] = useState<InventoryItemView | null>(null);
  const [historyItem, setHistoryItem] = useState<InventoryItemView | null>(
    null,
  );

  // Queries
  const { data: items = [], isLoading } = useQuery<InventoryItemView[]>({
    queryKey: ["inventoryItems"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listInventoryItems();
    },
    enabled: !!actor && !isFetching,
  });

  const { data: lowStockItems = [] } = useQuery<InventoryItemView[]>({
    queryKey: ["lowStockItems"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLowStockItems();
    },
    enabled: !!actor && !isFetching,
  });

  // Mutations
  const addMutation = useMutation({
    mutationFn: async (input: AddInventoryItemInput) => {
      if (!actor) throw new Error("No actor");
      return actor.addInventoryItem(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inventoryItems"] });
      queryClient.invalidateQueries({ queryKey: ["lowStockItems"] });
      toast.success(`${t("addInventoryItem")} — ${t("completed")}`);
      setShowItemForm(false);
    },
    onError: () => toast.error(t("noData")),
  });

  const updateMutation = useMutation({
    mutationFn: async ({
      id,
      input,
    }: { id: bigint; input: UpdateInventoryItemInput }) => {
      if (!actor) throw new Error("No actor");
      return actor.updateInventoryItem(id, input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inventoryItems"] });
      queryClient.invalidateQueries({ queryKey: ["lowStockItems"] });
      toast.success(`${t("save")} — ${t("completed")}`);
      setEditItem(null);
    },
    onError: () => toast.error(t("noData")),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("No actor");
      return actor.deleteInventoryItem(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inventoryItems"] });
      queryClient.invalidateQueries({ queryKey: ["lowStockItems"] });
      toast.success(`${t("delete")} — ${t("completed")}`);
      setDeleteItem(null);
    },
    onError: () => toast.error(t("noData")),
  });

  const changeMutation = useMutation({
    mutationFn: async (input: RecordInventoryChangeInput) => {
      if (!actor) throw new Error("No actor");
      return actor.recordInventoryChange(input);
    },
    onSuccess: (_, vars) => {
      queryClient.invalidateQueries({ queryKey: ["inventoryItems"] });
      queryClient.invalidateQueries({ queryKey: ["lowStockItems"] });
      queryClient.invalidateQueries({
        queryKey: ["inventoryHistory", vars.itemId.toString()],
      });
      toast.success(`${t("restock")}/${t("usage")} — ${t("completed")}`);
      setChangeItem(null);
    },
    onError: () => toast.error(t("noData")),
  });

  // Filtered list
  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchSearch =
        !search || item.name.toLowerCase().includes(search.toLowerCase());
      const matchCat =
        categoryFilter === "all" || item.category === categoryFilter;
      const isLow = item.quantity <= item.minimumThreshold;
      const matchStock =
        stockFilter === "all" ||
        (stockFilter === "low" && isLow) ||
        (stockFilter === "ok" && !isLow);
      return matchSearch && matchCat && matchStock;
    });
  }, [items, search, categoryFilter, stockFilter]);

  const lowStockSet = useMemo(
    () => new Set(lowStockItems.map((i) => i.id.toString())),
    [lowStockItems],
  );

  function openEdit(item: InventoryItemView) {
    setEditItem(item);
  }

  return (
    <div className="space-y-6" data-ocid="inventory.page">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
            <Package className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              {t("inventory")}
            </h1>
            <p className="text-sm text-muted-foreground">
              {items.length} {t("totalInventory").toLowerCase()}
            </p>
          </div>
        </div>
        <Button
          onClick={() => setShowItemForm(true)}
          className="gap-2"
          data-ocid="inventory.add_button"
        >
          <Plus className="h-4 w-4" />
          {t("addInventoryItem")}
        </Button>
      </div>

      {/* Low Stock Alert */}
      {lowStockItems.length > 0 && (
        <div
          className="flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-4"
          data-ocid="inventory.low_stock_alert"
        >
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
          <div>
            <p className="font-medium text-destructive">
              {t("lowStock")}: {lowStockItems.length}{" "}
              {lowStockItems.length === 1 ? "item" : "items"}
            </p>
            <div className="mt-1 flex flex-wrap gap-1.5">
              {lowStockItems.map((item) => (
                <span
                  key={item.id.toString()}
                  className="rounded-full bg-destructive/15 px-2.5 py-0.5 text-xs font-medium text-destructive"
                >
                  {item.name} ({item.quantity} {item.unit})
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative min-w-[200px] flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder={t("search")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
            data-ocid="inventory.search_input"
          />
        </div>
        <Select
          value={categoryFilter}
          onValueChange={(v) => setCategoryFilter(v as ItemCategory | "all")}
        >
          <SelectTrigger className="w-44" data-ocid="inventory.category_filter">
            <SelectValue placeholder={t("category")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">
              {t("category")}: {t("viewAll")}
            </SelectItem>
            {Object.values(ItemCategory).map((c) => (
              <SelectItem key={c} value={c}>
                {t(CATEGORY_KEYS[c])}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Tabs
          value={stockFilter}
          onValueChange={(v) => setStockFilter(v as StockFilter)}
        >
          <TabsList>
            <TabsTrigger value="all" data-ocid="inventory.filter.all_tab">
              {t("viewAll")}
            </TabsTrigger>
            <TabsTrigger value="low" data-ocid="inventory.filter.low_tab">
              {t("lowStock")}
            </TabsTrigger>
            <TabsTrigger value="ok" data-ocid="inventory.filter.ok_tab">
              OK
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Items Grid */}
      {isLoading ? (
        <div
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          data-ocid="inventory.loading_state"
        >
          {["g1", "g2", "g3", "g4", "g5", "g6"].map((sk) => (
            <Skeleton key={sk} className="h-44 w-full rounded-xl" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card py-16 text-center"
          data-ocid="inventory.empty_state"
        >
          <Package className="mb-3 h-10 w-10 text-muted-foreground/40" />
          <p className="font-medium text-foreground">{t("noRecordsFound")}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {t("addInventoryItem")}
          </p>
          <Button
            variant="outline"
            className="mt-4 gap-2"
            onClick={() => setShowItemForm(true)}
            data-ocid="inventory.empty_state.add_button"
          >
            <Plus className="h-4 w-4" />
            {t("addInventoryItem")}
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => {
            const isLow = lowStockSet.has(item.id.toString());
            const stockPct =
              item.minimumThreshold > 0
                ? Math.min((item.quantity / item.minimumThreshold) * 100, 100)
                : 100;
            return (
              <Card
                key={item.id.toString()}
                className={`relative overflow-hidden transition-smooth hover:shadow-md ${isLow ? "border-destructive/40" : "border-border"}`}
                data-ocid={`inventory.item.${idx + 1}`}
              >
                {isLow && (
                  <div className="absolute right-0 top-0 rounded-bl-lg bg-destructive px-2 py-0.5">
                    <span className="text-xs font-medium text-destructive-foreground">
                      {t("low")}
                    </span>
                  </div>
                )}
                <CardHeader className="pb-2 pt-4">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-base font-semibold leading-tight text-foreground">
                      {item.name}
                    </CardTitle>
                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium ${CATEGORY_COLORS[item.category]}`}
                    >
                      {t(CATEGORY_KEYS[item.category])}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3 pb-4">
                  {/* Quantity display */}
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-2xl font-bold text-foreground">
                        {item.quantity}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {item.unit} · min {item.minimumThreshold}
                      </p>
                    </div>
                    {/* Stock bar */}
                    <div className="w-24">
                      <div className="h-2 overflow-hidden rounded-full bg-muted">
                        <div
                          className={`h-full rounded-full transition-smooth ${isLow ? "bg-destructive" : "bg-primary"}`}
                          style={{ width: `${stockPct}%` }}
                        />
                      </div>
                      <p className="mt-0.5 text-right text-xs text-muted-foreground">
                        {Math.round(stockPct)}%
                      </p>
                    </div>
                  </div>
                  {item.notes && (
                    <p className="line-clamp-2 text-xs text-muted-foreground">
                      {item.notes}
                    </p>
                  )}

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-1.5 border-t border-border pt-3">
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-7 gap-1.5 text-xs"
                      onClick={() => setChangeItem(item)}
                      data-ocid={`inventory.record_change_button.${idx + 1}`}
                    >
                      <ChevronDown className="h-3 w-3" />
                      {t("changeType")}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-7 gap-1.5 text-xs"
                      onClick={() => setHistoryItem(item)}
                      data-ocid={`inventory.history_button.${idx + 1}`}
                    >
                      <History className="h-3 w-3" />
                      {t("inventoryHistory")}
                    </Button>
                    <div className="ml-auto flex gap-1">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-7 w-7"
                        onClick={() => openEdit(item)}
                        data-ocid={`inventory.edit_button.${idx + 1}`}
                      >
                        <Edit2 className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-7 w-7 text-destructive hover:bg-destructive/10 hover:text-destructive"
                        onClick={() => setDeleteItem(item)}
                        data-ocid={`inventory.delete_button.${idx + 1}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Add Item Dialog */}
      <Dialog
        open={showItemForm}
        onOpenChange={(open) => {
          if (!open) setShowItemForm(false);
        }}
      >
        <DialogContent className="sm:max-w-lg" data-ocid="inventory.add_dialog">
          <DialogHeader>
            <DialogTitle className="font-display">
              {t("addInventoryItem")}
            </DialogTitle>
          </DialogHeader>
          <ItemForm
            onSubmit={(data) => addMutation.mutate(data)}
            onClose={() => setShowItemForm(false)}
            loading={addMutation.isPending}
            t={t}
          />
        </DialogContent>
      </Dialog>

      {/* Edit Item Dialog */}
      <Dialog
        open={!!editItem}
        onOpenChange={(open) => {
          if (!open) setEditItem(null);
        }}
      >
        <DialogContent
          className="sm:max-w-lg"
          data-ocid="inventory.edit_dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display">
              {t("edit")} — {editItem?.name}
            </DialogTitle>
          </DialogHeader>
          {editItem && (
            <ItemForm
              initial={editItem}
              onSubmit={(data) =>
                updateMutation.mutate({ id: editItem.id, input: data })
              }
              onClose={() => setEditItem(null)}
              loading={updateMutation.isPending}
              t={t}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Record Change Dialog */}
      <Dialog
        open={!!changeItem}
        onOpenChange={(open) => {
          if (!open) setChangeItem(null);
        }}
      >
        <DialogContent
          className="sm:max-w-md"
          data-ocid="inventory.change_dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display">
              {t("changeType")}
            </DialogTitle>
          </DialogHeader>
          {changeItem && (
            <ChangeForm
              item={changeItem}
              onSubmit={(data) => changeMutation.mutate(data)}
              onClose={() => setChangeItem(null)}
              loading={changeMutation.isPending}
              t={t}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* History Dialog */}
      <Dialog
        open={!!historyItem}
        onOpenChange={(open) => {
          if (!open) setHistoryItem(null);
        }}
      >
        <DialogContent
          className="sm:max-w-lg"
          data-ocid="inventory.history_dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display">
              {t("inventoryHistory")} — {historyItem?.name}
            </DialogTitle>
          </DialogHeader>
          {historyItem && (
            <HistoryPanel
              item={historyItem}
              onClose={() => setHistoryItem(null)}
              t={t}
              actor={actor}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog
        open={!!deleteItem}
        onOpenChange={(open) => {
          if (!open) setDeleteItem(null);
        }}
      >
        <AlertDialogContent data-ocid="inventory.delete_dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>{t("confirmDelete")}</AlertDialogTitle>
            <AlertDialogDescription>
              {t("areYouSure")} <strong>{deleteItem?.name}</strong>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="inventory.delete.cancel_button">
              {t("cancel")}
            </AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => deleteItem && deleteMutation.mutate(deleteItem.id)}
              data-ocid="inventory.delete.confirm_button"
            >
              {deleteMutation.isPending ? t("loading") : t("delete")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
