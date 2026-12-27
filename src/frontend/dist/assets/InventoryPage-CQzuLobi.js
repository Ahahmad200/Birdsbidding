import { c as createLucideIcon, u as useLanguage, k as useActor, l as useQueryClient, r as reactExports, m as useQuery, n as useMutation, j as jsxRuntimeExports, P as Package, o as Button, p as Search, I as Input, q as Select, s as SelectTrigger, t as SelectValue, v as SelectContent, w as SelectItem, E as ItemCategory, C as Card, f as CardHeader, g as CardTitle, b as CardContent, x as ChevronDown, z as ue, y as Label, F as ChangeType } from "./index-DdNgYHzs.js";
import { P as Plus, T as Trash2, D as Dialog, h as DialogContent, i as DialogHeader, j as DialogTitle, A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction, k as Textarea, l as DialogFooter } from "./textarea-D1Ac4veT.js";
import { S as Skeleton } from "./skeleton-UKmorlJ2.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, P as Pen } from "./tabs-D6QdBB-6.js";
import { T as TriangleAlert } from "./triangle-alert-Dx1tNlq-.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
];
const History = createLucideIcon("history", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "M5 12h14", key: "1ays0h" }]];
const Minus = createLucideIcon("minus", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
];
const RefreshCw = createLucideIcon("refresh-cw", __iconNode);
const CATEGORY_KEYS = {
  [ItemCategory.Seeds]: "seeds",
  [ItemCategory.Fertilizer]: "fertilizer",
  [ItemCategory.Tools]: "tools",
  [ItemCategory.Equipment]: "equipment",
  [ItemCategory.Other]: "other"
};
const CATEGORY_COLORS = {
  [ItemCategory.Seeds]: "bg-accent/20 text-accent-foreground border-accent/30",
  [ItemCategory.Fertilizer]: "bg-primary/15 text-primary border-primary/30",
  [ItemCategory.Tools]: "bg-muted text-muted-foreground border-border",
  [ItemCategory.Equipment]: "bg-secondary text-secondary-foreground border-border",
  [ItemCategory.Other]: "bg-card text-foreground border-border"
};
function formatTimestamp(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString();
}
function ItemForm({ initial, onSubmit, onClose, loading, t }) {
  const [name, setName] = reactExports.useState((initial == null ? void 0 : initial.name) ?? "");
  const [quantity, setQuantity] = reactExports.useState(String((initial == null ? void 0 : initial.quantity) ?? ""));
  const [unit, setUnit] = reactExports.useState((initial == null ? void 0 : initial.unit) ?? "");
  const [category, setCategory] = reactExports.useState(
    (initial == null ? void 0 : initial.category) ?? ItemCategory.Seeds
  );
  const [minimumThreshold, setMinimumThreshold] = reactExports.useState(
    String((initial == null ? void 0 : initial.minimumThreshold) ?? "")
  );
  const [notes, setNotes] = reactExports.useState((initial == null ? void 0 : initial.notes) ?? "");
  function handleSubmit(e) {
    e.preventDefault();
    onSubmit({
      name: name.trim(),
      quantity: Number.parseFloat(quantity) || 0,
      unit: unit.trim(),
      category,
      minimumThreshold: Number.parseFloat(minimumThreshold) || 0,
      notes: notes.trim()
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-4 sm:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "inv-name", children: t("name") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "inv-name",
            value: name,
            onChange: (e) => setName(e.target.value),
            required: true,
            className: "mt-1",
            "data-ocid": "inventory.form.name_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "inv-qty", children: t("quantity") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "inv-qty",
            type: "number",
            min: "0",
            step: "0.01",
            value: quantity,
            onChange: (e) => setQuantity(e.target.value),
            required: true,
            className: "mt-1",
            "data-ocid": "inventory.form.quantity_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "inv-unit", children: t("unit") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "inv-unit",
            value: unit,
            onChange: (e) => setUnit(e.target.value),
            placeholder: "kg, bags, pcs…",
            required: true,
            className: "mt-1",
            "data-ocid": "inventory.form.unit_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "inv-cat", children: t("category") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: category,
            onValueChange: (v) => setCategory(v),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  id: "inv-cat",
                  className: "mt-1",
                  "data-ocid": "inventory.form.category_select",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: Object.values(ItemCategory).map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c, children: t(CATEGORY_KEYS[c]) }, c)) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "inv-min", children: t("minimumThreshold") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "inv-min",
            type: "number",
            min: "0",
            step: "0.01",
            value: minimumThreshold,
            onChange: (e) => setMinimumThreshold(e.target.value),
            required: true,
            className: "mt-1",
            "data-ocid": "inventory.form.threshold_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "inv-notes", children: t("notes") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            id: "inv-notes",
            value: notes,
            onChange: (e) => setNotes(e.target.value),
            rows: 2,
            className: "mt-1",
            "data-ocid": "inventory.form.notes_textarea"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: "outline",
          onClick: onClose,
          "data-ocid": "inventory.form.cancel_button",
          children: t("cancel")
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "submit",
          disabled: loading,
          "data-ocid": "inventory.form.submit_button",
          children: loading ? t("loading") : t("save")
        }
      )
    ] })
  ] });
}
function ChangeForm({ item, onSubmit, onClose, loading, t }) {
  const [changeType, setChangeType] = reactExports.useState(ChangeType.Restock);
  const [changeAmount, setChangeAmount] = reactExports.useState("");
  const [notes, setNotes] = reactExports.useState("");
  function handleSubmit(e) {
    e.preventDefault();
    onSubmit({
      itemId: item.id,
      changeType,
      changeAmount: Number.parseFloat(changeAmount) || 0,
      notes: notes.trim()
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-muted/40 px-4 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: item.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
        t("quantity"),
        ": ",
        item.quantity,
        " ",
        item.unit
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: t("changeType") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            variant: changeType === ChangeType.Restock ? "default" : "outline",
            size: "sm",
            className: "flex-1 gap-2",
            onClick: () => setChangeType(ChangeType.Restock),
            "data-ocid": "inventory.change.restock_toggle",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-3.5 w-3.5" }),
              t("restock")
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            variant: changeType === ChangeType.Usage ? "default" : "outline",
            size: "sm",
            className: "flex-1 gap-2",
            onClick: () => setChangeType(ChangeType.Usage),
            "data-ocid": "inventory.change.usage_toggle",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "h-3.5 w-3.5" }),
              t("usage")
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "change-amt", children: t("amount") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "change-amt",
          type: "number",
          min: "0.01",
          step: "0.01",
          value: changeAmount,
          onChange: (e) => setChangeAmount(e.target.value),
          required: true,
          className: "mt-1",
          "data-ocid": "inventory.change.amount_input"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "change-notes", children: t("notes") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Textarea,
        {
          id: "change-notes",
          value: notes,
          onChange: (e) => setNotes(e.target.value),
          rows: 2,
          className: "mt-1",
          "data-ocid": "inventory.change.notes_textarea"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: "outline",
          onClick: onClose,
          "data-ocid": "inventory.change.cancel_button",
          children: t("cancel")
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "submit",
          disabled: loading,
          "data-ocid": "inventory.change.submit_button",
          children: loading ? t("loading") : t("save")
        }
      )
    ] })
  ] });
}
function HistoryPanel({ item, onClose, t, actor }) {
  const { data: history = [], isLoading } = useQuery({
    queryKey: ["inventoryHistory", item.id.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listInventoryHistory(item.id);
    },
    enabled: !!actor
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-muted/40 px-4 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: item.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
        t("quantity"),
        ": ",
        item.quantity,
        " ",
        item.unit
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-h-80 overflow-y-auto space-y-2 pr-1", children: isLoading ? ["s1", "s2", "s3", "s4"].map((sk) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full rounded-lg" }, sk)) : history.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-lg border border-border bg-card py-8 text-center",
        "data-ocid": "inventory.history.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(History, { className: "mx-auto mb-2 h-8 w-8 text-muted-foreground/50" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t("noRecordsFound") })
        ]
      }
    ) : [...history].sort((a, b) => Number(b.recordedAt - a.recordedAt)).map((h, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-start justify-between rounded-lg border border-border bg-card px-4 py-3",
        "data-ocid": `inventory.history.item.${i + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${h.changeType === ChangeType.Restock ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"}`,
                children: h.changeType === ChangeType.Restock ? /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "h-3.5 w-3.5" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-foreground", children: [
                h.changeType === ChangeType.Restock ? "+" : "-",
                h.changeAmount,
                " ",
                item.unit
              ] }),
              h.notes && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: h.notes })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: formatTimestamp(h.recordedAt) })
        ]
      },
      h.id.toString()
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogFooter, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        variant: "outline",
        onClick: onClose,
        "data-ocid": "inventory.history.close_button",
        children: t("cancel")
      }
    ) })
  ] });
}
function InventoryPage() {
  const { t } = useLanguage();
  const { actor, isFetching } = useActor();
  const queryClient = useQueryClient();
  const [search, setSearch] = reactExports.useState("");
  const [categoryFilter, setCategoryFilter] = reactExports.useState(
    "all"
  );
  const [stockFilter, setStockFilter] = reactExports.useState("all");
  const [showItemForm, setShowItemForm] = reactExports.useState(false);
  const [editItem, setEditItem] = reactExports.useState(null);
  const [deleteItem, setDeleteItem] = reactExports.useState(null);
  const [changeItem, setChangeItem] = reactExports.useState(null);
  const [historyItem, setHistoryItem] = reactExports.useState(
    null
  );
  const { data: items = [], isLoading } = useQuery({
    queryKey: ["inventoryItems"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listInventoryItems();
    },
    enabled: !!actor && !isFetching
  });
  const { data: lowStockItems = [] } = useQuery({
    queryKey: ["lowStockItems"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLowStockItems();
    },
    enabled: !!actor && !isFetching
  });
  const addMutation = useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("No actor");
      return actor.addInventoryItem(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inventoryItems"] });
      queryClient.invalidateQueries({ queryKey: ["lowStockItems"] });
      ue.success(`${t("addInventoryItem")} — ${t("completed")}`);
      setShowItemForm(false);
    },
    onError: () => ue.error(t("noData"))
  });
  const updateMutation = useMutation({
    mutationFn: async ({
      id,
      input
    }) => {
      if (!actor) throw new Error("No actor");
      return actor.updateInventoryItem(id, input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inventoryItems"] });
      queryClient.invalidateQueries({ queryKey: ["lowStockItems"] });
      ue.success(`${t("save")} — ${t("completed")}`);
      setEditItem(null);
    },
    onError: () => ue.error(t("noData"))
  });
  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("No actor");
      return actor.deleteInventoryItem(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inventoryItems"] });
      queryClient.invalidateQueries({ queryKey: ["lowStockItems"] });
      ue.success(`${t("delete")} — ${t("completed")}`);
      setDeleteItem(null);
    },
    onError: () => ue.error(t("noData"))
  });
  const changeMutation = useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("No actor");
      return actor.recordInventoryChange(input);
    },
    onSuccess: (_, vars) => {
      queryClient.invalidateQueries({ queryKey: ["inventoryItems"] });
      queryClient.invalidateQueries({ queryKey: ["lowStockItems"] });
      queryClient.invalidateQueries({
        queryKey: ["inventoryHistory", vars.itemId.toString()]
      });
      ue.success(`${t("restock")}/${t("usage")} — ${t("completed")}`);
      setChangeItem(null);
    },
    onError: () => ue.error(t("noData"))
  });
  const filtered = reactExports.useMemo(() => {
    return items.filter((item) => {
      const matchSearch = !search || item.name.toLowerCase().includes(search.toLowerCase());
      const matchCat = categoryFilter === "all" || item.category === categoryFilter;
      const isLow = item.quantity <= item.minimumThreshold;
      const matchStock = stockFilter === "all" || stockFilter === "low" && isLow || stockFilter === "ok" && !isLow;
      return matchSearch && matchCat && matchStock;
    });
  }, [items, search, categoryFilter, stockFilter]);
  const lowStockSet = reactExports.useMemo(
    () => new Set(lowStockItems.map((i) => i.id.toString())),
    [lowStockItems]
  );
  function openEdit(item) {
    setEditItem(item);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "inventory.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-5 w-5 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: t("inventory") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
            items.length,
            " ",
            t("totalInventory").toLowerCase()
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: () => setShowItemForm(true),
          className: "gap-2",
          "data-ocid": "inventory.add_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
            t("addInventoryItem")
          ]
        }
      )
    ] }),
    lowStockItems.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-4",
        "data-ocid": "inventory.low_stock_alert",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "mt-0.5 h-5 w-5 shrink-0 text-destructive" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-medium text-destructive", children: [
              t("lowStock"),
              ": ",
              lowStockItems.length,
              " ",
              lowStockItems.length === 1 ? "item" : "items"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 flex flex-wrap gap-1.5", children: lowStockItems.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: "rounded-full bg-destructive/15 px-2.5 py-0.5 text-xs font-medium text-destructive",
                children: [
                  item.name,
                  " (",
                  item.quantity,
                  " ",
                  item.unit,
                  ")"
                ]
              },
              item.id.toString()
            )) })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-w-[200px] flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: t("search"),
            value: search,
            onChange: (e) => setSearch(e.target.value),
            className: "pl-9",
            "data-ocid": "inventory.search_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Select,
        {
          value: categoryFilter,
          onValueChange: (v) => setCategoryFilter(v),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "w-44", "data-ocid": "inventory.category_filter", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: t("category") }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: "all", children: [
                t("category"),
                ": ",
                t("viewAll")
              ] }),
              Object.values(ItemCategory).map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c, children: t(CATEGORY_KEYS[c]) }, c))
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Tabs,
        {
          value: stockFilter,
          onValueChange: (v) => setStockFilter(v),
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "all", "data-ocid": "inventory.filter.all_tab", children: t("viewAll") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "low", "data-ocid": "inventory.filter.low_tab", children: t("lowStock") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "ok", "data-ocid": "inventory.filter.ok_tab", children: "OK" })
          ] })
        }
      )
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3",
        "data-ocid": "inventory.loading_state",
        children: ["g1", "g2", "g3", "g4", "g5", "g6"].map((sk) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-44 w-full rounded-xl" }, sk))
      }
    ) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card py-16 text-center",
        "data-ocid": "inventory.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "mb-3 h-10 w-10 text-muted-foreground/40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: t("noRecordsFound") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: t("addInventoryItem") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              className: "mt-4 gap-2",
              onClick: () => setShowItemForm(true),
              "data-ocid": "inventory.empty_state.add_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
                t("addInventoryItem")
              ]
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3", children: filtered.map((item, idx) => {
      const isLow = lowStockSet.has(item.id.toString());
      const stockPct = item.minimumThreshold > 0 ? Math.min(item.quantity / item.minimumThreshold * 100, 100) : 100;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Card,
        {
          className: `relative overflow-hidden transition-smooth hover:shadow-md ${isLow ? "border-destructive/40" : "border-border"}`,
          "data-ocid": `inventory.item.${idx + 1}`,
          children: [
            isLow && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute right-0 top-0 rounded-bl-lg bg-destructive px-2 py-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-destructive-foreground", children: t("low") }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2 pt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold leading-tight text-foreground", children: item.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium ${CATEGORY_COLORS[item.category]}`,
                  children: t(CATEGORY_KEYS[item.category])
                }
              )
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-3 pb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-foreground", children: item.quantity }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                    item.unit,
                    " · min ",
                    item.minimumThreshold
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-24", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 overflow-hidden rounded-full bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `h-full rounded-full transition-smooth ${isLow ? "bg-destructive" : "bg-primary"}`,
                      style: { width: `${stockPct}%` }
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-0.5 text-right text-xs text-muted-foreground", children: [
                    Math.round(stockPct),
                    "%"
                  ] })
                ] })
              ] }),
              item.notes && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "line-clamp-2 text-xs text-muted-foreground", children: item.notes }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-1.5 border-t border-border pt-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "sm",
                    variant: "outline",
                    className: "h-7 gap-1.5 text-xs",
                    onClick: () => setChangeItem(item),
                    "data-ocid": `inventory.record_change_button.${idx + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-3 w-3" }),
                      t("changeType")
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "sm",
                    variant: "outline",
                    className: "h-7 gap-1.5 text-xs",
                    onClick: () => setHistoryItem(item),
                    "data-ocid": `inventory.history_button.${idx + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(History, { className: "h-3 w-3" }),
                      t("inventoryHistory")
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto flex gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "icon",
                      variant: "ghost",
                      className: "h-7 w-7",
                      onClick: () => openEdit(item),
                      "data-ocid": `inventory.edit_button.${idx + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "h-3.5 w-3.5" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "icon",
                      variant: "ghost",
                      className: "h-7 w-7 text-destructive hover:bg-destructive/10 hover:text-destructive",
                      onClick: () => setDeleteItem(item),
                      "data-ocid": `inventory.delete_button.${idx + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
                    }
                  )
                ] })
              ] })
            ] })
          ]
        },
        item.id.toString()
      );
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: showItemForm,
        onOpenChange: (open) => {
          if (!open) setShowItemForm(false);
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-lg", "data-ocid": "inventory.add_dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: t("addInventoryItem") }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ItemForm,
            {
              onSubmit: (data) => addMutation.mutate(data),
              onClose: () => setShowItemForm(false),
              loading: addMutation.isPending,
              t
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: !!editItem,
        onOpenChange: (open) => {
          if (!open) setEditItem(null);
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "sm:max-w-lg",
            "data-ocid": "inventory.edit_dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display", children: [
                t("edit"),
                " — ",
                editItem == null ? void 0 : editItem.name
              ] }) }),
              editItem && /* @__PURE__ */ jsxRuntimeExports.jsx(
                ItemForm,
                {
                  initial: editItem,
                  onSubmit: (data) => updateMutation.mutate({ id: editItem.id, input: data }),
                  onClose: () => setEditItem(null),
                  loading: updateMutation.isPending,
                  t
                }
              )
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: !!changeItem,
        onOpenChange: (open) => {
          if (!open) setChangeItem(null);
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "sm:max-w-md",
            "data-ocid": "inventory.change_dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: t("changeType") }) }),
              changeItem && /* @__PURE__ */ jsxRuntimeExports.jsx(
                ChangeForm,
                {
                  item: changeItem,
                  onSubmit: (data) => changeMutation.mutate(data),
                  onClose: () => setChangeItem(null),
                  loading: changeMutation.isPending,
                  t
                }
              )
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: !!historyItem,
        onOpenChange: (open) => {
          if (!open) setHistoryItem(null);
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "sm:max-w-lg",
            "data-ocid": "inventory.history_dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display", children: [
                t("inventoryHistory"),
                " — ",
                historyItem == null ? void 0 : historyItem.name
              ] }) }),
              historyItem && /* @__PURE__ */ jsxRuntimeExports.jsx(
                HistoryPanel,
                {
                  item: historyItem,
                  onClose: () => setHistoryItem(null),
                  t,
                  actor
                }
              )
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: !!deleteItem,
        onOpenChange: (open) => {
          if (!open) setDeleteItem(null);
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "inventory.delete_dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: t("confirmDelete") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogDescription, { children: [
              t("areYouSure"),
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: deleteItem == null ? void 0 : deleteItem.name })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "inventory.delete.cancel_button", children: t("cancel") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                onClick: () => deleteItem && deleteMutation.mutate(deleteItem.id),
                "data-ocid": "inventory.delete.confirm_button",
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
  InventoryPage as default
};
