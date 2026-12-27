import { c as createLucideIcon, u as useLanguage, k as useActor, l as useQueryClient, r as reactExports, m as useQuery, n as useMutation, H as HealthStatus, j as jsxRuntimeExports, D as Beef, o as Button, p as Search, I as Input, q as Select, s as SelectTrigger, t as SelectValue, v as SelectContent, w as SelectItem, C as Card, b as CardContent, x as ChevronDown, z as ue, X, y as Label } from "./index-DdNgYHzs.js";
import { P as Plus, T as Trash2, D as Dialog, h as DialogContent, i as DialogHeader, j as DialogTitle, A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction, k as Textarea, l as DialogFooter } from "./textarea-D1Ac4veT.js";
import { S as Skeleton } from "./skeleton-UKmorlJ2.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
  [
    "path",
    {
      d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
      key: "116196"
    }
  ],
  ["path", { d: "M12 11h4", key: "1jrz19" }],
  ["path", { d: "M12 16h4", key: "n85exb" }],
  ["path", { d: "M8 11h.01", key: "1dfujw" }],
  ["path", { d: "M8 16h.01", key: "18s6g9" }]
];
const ClipboardList = createLucideIcon("clipboard-list", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", key: "1m0v6g" }],
  [
    "path",
    {
      d: "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",
      key: "ohrbg2"
    }
  ]
];
const SquarePen = createLucideIcon("square-pen", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m18 2 4 4", key: "22kx64" }],
  ["path", { d: "m17 7 3-3", key: "1w1zoj" }],
  ["path", { d: "M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5", key: "1exhtz" }],
  ["path", { d: "m9 11 4 4", key: "rovt3i" }],
  ["path", { d: "m5 19-3 3", key: "59f2uf" }],
  ["path", { d: "m14 4 6 6", key: "yqp9t2" }]
];
const Syringe = createLucideIcon("syringe", __iconNode);
function healthBadgeVariant(status) {
  switch (status) {
    case HealthStatus.Healthy:
      return "bg-primary/15 text-primary border-primary/25";
    case HealthStatus.Sick:
      return "bg-destructive/15 text-destructive border-destructive/25";
    case HealthStatus.Recovering:
      return "bg-accent/20 text-accent-foreground border-accent/30";
    case HealthStatus.Deceased:
      return "bg-muted text-muted-foreground border-border";
  }
}
function formatTs(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString();
}
const ANIMAL_TYPES = [
  "Cattle",
  "Goat",
  "Sheep",
  "Pig",
  "Poultry",
  "Horse",
  "Rabbit",
  "Other"
];
const EVENT_TYPES = [
  "Vaccination",
  "Treatment",
  "Check-up",
  "Surgery",
  "Injury",
  "Illness",
  "Birth",
  "Other"
];
function LivestockForm({
  initial,
  onSubmit,
  onCancel,
  isSaving,
  t
}) {
  const [form, setForm] = reactExports.useState({
    animalType: (initial == null ? void 0 : initial.animalType) ?? "",
    breed: (initial == null ? void 0 : initial.breed) ?? "",
    age: (initial == null ? void 0 : initial.age) ?? 0,
    weight: (initial == null ? void 0 : initial.weight) ?? 0,
    healthStatus: (initial == null ? void 0 : initial.healthStatus) ?? HealthStatus.Healthy,
    notes: (initial == null ? void 0 : initial.notes) ?? ""
  });
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.animalType) {
      ue.error("Animal type is required");
      return;
    }
    onSubmit(form);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ls-animalType", children: t("animalType") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: form.animalType,
            onValueChange: (v) => set("animalType", v),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  id: "ls-animalType",
                  "data-ocid": "livestock.form.animalType.select",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: t("animalType") })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: ANIMAL_TYPES.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: a, children: a }, a)) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ls-breed", children: t("breed") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "ls-breed",
            value: form.breed,
            onChange: (e) => set("breed", e.target.value),
            placeholder: "e.g. Friesian",
            "data-ocid": "livestock.form.breed.input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ls-age", children: t("age") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "ls-age",
            type: "number",
            min: 0,
            value: form.age,
            onChange: (e) => set("age", Number(e.target.value)),
            "data-ocid": "livestock.form.age.input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ls-weight", children: t("weight") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "ls-weight",
            type: "number",
            min: 0,
            step: 0.1,
            value: form.weight,
            onChange: (e) => set("weight", Number(e.target.value)),
            "data-ocid": "livestock.form.weight.input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ls-healthStatus", children: t("healthStatus") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: form.healthStatus,
            onValueChange: (v) => set("healthStatus", v),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  id: "ls-healthStatus",
                  "data-ocid": "livestock.form.healthStatus.select",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: Object.values(HealthStatus).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s, children: s }, s)) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ls-notes", children: t("notes") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            id: "ls-notes",
            rows: 2,
            value: form.notes,
            onChange: (e) => set("notes", e.target.value),
            placeholder: "Optional notes...",
            "data-ocid": "livestock.form.notes.textarea"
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
          onClick: onCancel,
          "data-ocid": "livestock.form.cancel_button",
          children: t("cancel")
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "submit",
          disabled: isSaving,
          "data-ocid": "livestock.form.submit_button",
          children: isSaving ? t("loading") : t("save")
        }
      )
    ] })
  ] });
}
function HealthRecordForm({
  livestockId,
  onSubmit,
  onCancel,
  isSaving,
  t
}) {
  const [form, setForm] = reactExports.useState({
    eventType: "",
    description: "",
    eventDate: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
    vetNotes: "",
    nextVaccinationDate: ""
  });
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.eventType) {
      ue.error("Event type is required");
      return;
    }
    const input = {
      livestockId,
      eventType: form.eventType,
      description: form.description,
      eventDate: BigInt(new Date(form.eventDate).getTime()) * 1000000n,
      vetNotes: form.vetNotes,
      nextVaccinationDate: form.nextVaccinationDate ? BigInt(new Date(form.nextVaccinationDate).getTime()) * 1000000n : void 0
    };
    onSubmit(input);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "hr-eventType", children: t("eventType") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: form.eventType,
            onValueChange: (v) => set("eventType", v),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  id: "hr-eventType",
                  "data-ocid": "livestock.health_form.eventType.select",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: t("eventType") })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: EVENT_TYPES.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: e, children: e }, e)) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "hr-eventDate", children: t("eventDate") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "hr-eventDate",
            type: "date",
            value: form.eventDate,
            onChange: (e) => set("eventDate", e.target.value),
            "data-ocid": "livestock.health_form.eventDate.input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "hr-description", children: t("description") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            id: "hr-description",
            rows: 2,
            value: form.description,
            onChange: (e) => set("description", e.target.value),
            "data-ocid": "livestock.health_form.description.textarea"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "hr-vetNotes", children: t("vetNotes") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            id: "hr-vetNotes",
            rows: 2,
            value: form.vetNotes,
            onChange: (e) => set("vetNotes", e.target.value),
            "data-ocid": "livestock.health_form.vetNotes.textarea"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "hr-nextVax", children: t("nextVaccination") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "hr-nextVax",
            type: "date",
            value: form.nextVaccinationDate,
            onChange: (e) => set("nextVaccinationDate", e.target.value),
            "data-ocid": "livestock.health_form.nextVaccination.input"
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
          onClick: onCancel,
          "data-ocid": "livestock.health_form.cancel_button",
          children: t("cancel")
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "submit",
          disabled: isSaving,
          "data-ocid": "livestock.health_form.submit_button",
          children: isSaving ? t("loading") : t("save")
        }
      )
    ] })
  ] });
}
function DetailPanel({
  livestock,
  healthRecords,
  isLoadingRecords,
  onAddRecord,
  onClose,
  t
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full flex-col", "data-ocid": "livestock.detail.panel", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between border-b border-border bg-card px-5 py-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Beef, { className: "h-5 w-5 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display text-lg font-semibold text-foreground", children: [
            livestock.animalType,
            " — ",
            livestock.breed
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${healthBadgeVariant(livestock.healthStatus)}`,
              children: livestock.healthStatus
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          size: "icon",
          variant: "ghost",
          onClick: onClose,
          "data-ocid": "livestock.detail.close_button",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3 bg-muted/30 p-4", children: [
      { label: t("age"), value: `${livestock.age} mo` },
      { label: t("weight"), value: `${livestock.weight} kg` },
      { label: "Added", value: formatTs(livestock.createdAt) }
    ].map(({ label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-lg border border-border bg-card p-3 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 font-semibold text-foreground", children: value })
        ]
      },
      label
    )) }),
    livestock.notes && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border px-5 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("notes") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 text-sm text-foreground", children: livestock.notes })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 flex-col overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 py-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground", children: t("healthRecords") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            onClick: onAddRecord,
            "data-ocid": "livestock.detail.add_health_record_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "mr-1.5 h-3.5 w-3.5" }),
              t("addHealthRecord")
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto px-5 pb-5 space-y-3", children: isLoadingRecords ? ["a", "b", "c"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 w-full rounded-lg" }, k)) : healthRecords.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center justify-center rounded-lg border border-dashed border-border py-10 text-center",
          "data-ocid": "livestock.health_records.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "mb-2 h-8 w-8 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t("noRecordsFound") })
          ]
        }
      ) : healthRecords.map((rec, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-lg border border-border bg-card p-4",
          "data-ocid": `livestock.health_records.item.${idx + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Syringe, { className: "h-3.5 w-3.5 text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: rec.eventType })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: formatTs(rec.eventDate) })
            ] }),
            rec.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1.5 text-sm text-foreground", children: rec.description }),
            rec.vetNotes && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium", children: [
                t("vetNotes"),
                ":"
              ] }),
              " ",
              rec.vetNotes
            ] }),
            rec.nextVaccinationDate && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 flex items-center gap-1.5 text-xs text-primary", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Syringe, { className: "h-3 w-3" }),
              t("nextVaccination"),
              ": ",
              formatTs(rec.nextVaccinationDate)
            ] })
          ]
        },
        String(rec.id)
      )) })
    ] })
  ] });
}
function LivestockPage() {
  const { t } = useLanguage();
  const { actor, isFetching } = useActor();
  const queryClient = useQueryClient();
  const [search, setSearch] = reactExports.useState("");
  const [filterStatus, setFilterStatus] = reactExports.useState("all");
  const [selectedId, setSelectedId] = reactExports.useState(null);
  const [showAddModal, setShowAddModal] = reactExports.useState(false);
  const [editTarget, setEditTarget] = reactExports.useState(null);
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  const [showHealthForm, setShowHealthForm] = reactExports.useState(false);
  const { data: livestock = [], isLoading } = useQuery({
    queryKey: ["livestock"],
    queryFn: async () => actor ? actor.listLivestock() : [],
    enabled: !!actor && !isFetching
  });
  const selectedLivestock = livestock.find((l) => l.id === selectedId) ?? null;
  const { data: healthRecords = [], isLoading: isLoadingRecords } = useQuery({
    queryKey: ["healthRecords", selectedId == null ? void 0 : selectedId.toString()],
    queryFn: async () => actor && selectedId != null ? actor.listHealthRecords(selectedId) : [],
    enabled: !!actor && !isFetching && selectedId != null
  });
  const addMutation = useMutation({
    mutationFn: (input) => actor.addLivestock(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["livestock"] });
      ue.success("Livestock added successfully");
      setShowAddModal(false);
    },
    onError: () => ue.error("Failed to add livestock")
  });
  const updateMutation = useMutation({
    mutationFn: ({ id, input }) => actor.updateLivestock(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["livestock"] });
      ue.success("Livestock updated successfully");
      setEditTarget(null);
    },
    onError: () => ue.error("Failed to update livestock")
  });
  const deleteMutation = useMutation({
    mutationFn: (id) => actor.deleteLivestock(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["livestock"] });
      ue.success("Livestock deleted");
      if (selectedId === deleteTarget) setSelectedId(null);
      setDeleteTarget(null);
    },
    onError: () => ue.error("Failed to delete livestock")
  });
  const addHealthMutation = useMutation({
    mutationFn: (input) => actor.addHealthRecord(input),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["healthRecords", selectedId == null ? void 0 : selectedId.toString()]
      });
      ue.success("Health record added");
      setShowHealthForm(false);
    },
    onError: () => ue.error("Failed to add health record")
  });
  const filtered = livestock.filter((l) => {
    const matchesSearch = l.animalType.toLowerCase().includes(search.toLowerCase()) || l.breed.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = filterStatus === "all" || l.healthStatus === filterStatus;
    return matchesSearch && matchesStatus;
  });
  const counts = Object.values(HealthStatus).reduce(
    (acc, s) => {
      acc[s] = livestock.filter((l) => l.healthStatus === s).length;
      return acc;
    },
    {
      [HealthStatus.Healthy]: 0,
      [HealthStatus.Sick]: 0,
      [HealthStatus.Recovering]: 0,
      [HealthStatus.Deceased]: 0
    }
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full gap-0 md:gap-6", "data-ocid": "livestock.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: `flex flex-col gap-5 ${selectedId != null ? "hidden md:flex md:w-1/2 lg:w-3/5" : "w-full"}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Beef, { className: "h-5 w-5 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: t("livestock") })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                onClick: () => setShowAddModal(true),
                "data-ocid": "livestock.add_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "mr-2 h-4 w-4" }),
                  t("addLivestock")
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3 sm:grid-cols-4", children: Object.values(HealthStatus).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setFilterStatus(filterStatus === s ? "all" : s),
              className: `rounded-xl border p-3 text-left transition-smooth ${filterStatus === s ? "border-primary/40 bg-primary/10" : "border-border bg-card hover:border-primary/30"}`,
              "data-ocid": `livestock.filter.${s.toLowerCase()}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t(s.toLowerCase()) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: `text-xl font-bold ${healthBadgeVariant(s).split(" ")[1]}`,
                    children: counts[s] ?? 0
                  }
                )
              ]
            },
            s
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 sm:flex-row", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  className: "pl-9",
                  placeholder: t("search"),
                  value: search,
                  onChange: (e) => setSearch(e.target.value),
                  "data-ocid": "livestock.search_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: filterStatus,
                onValueChange: (v) => setFilterStatus(v),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectTrigger,
                    {
                      className: "w-40",
                      "data-ocid": "livestock.status_filter.select",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Status" }),
                    Object.values(HealthStatus).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s, children: s }, s))
                  ] })
                ]
              }
            )
          ] }),
          isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "livestock.loading_state", children: ["a", "b", "c", "d", "e"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 w-full rounded-xl" }, k)) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { "data-ocid": "livestock.empty_state", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "flex flex-col items-center justify-center py-16 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Beef, { className: "h-8 w-8 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold text-foreground", children: "No livestock found" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: search || filterStatus !== "all" ? "Try adjusting your filters." : "Add your first animal to get started." }),
            !search && filterStatus === "all" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                className: "mt-4",
                onClick: () => setShowAddModal(true),
                "data-ocid": "livestock.empty_state.add_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "mr-2 h-4 w-4" }),
                  " ",
                  t("addLivestock")
                ]
              }
            )
          ] }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: filtered.map((animal, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setSelectedId(selectedId === animal.id ? null : animal.id),
              className: `w-full rounded-xl border bg-card p-4 text-left transition-smooth hover:border-primary/40 hover:shadow-sm ${selectedId === animal.id ? "border-primary/50 ring-1 ring-primary/20" : "border-border"}`,
              "data-ocid": `livestock.item.${idx + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Beef, { className: "h-4 w-4 text-primary" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-semibold text-foreground truncate", children: [
                      animal.animalType,
                      animal.breed && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-normal text-muted-foreground", children: [
                        " ",
                        "· ",
                        animal.breed
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                      animal.age,
                      " mo · ",
                      animal.weight,
                      " kg"
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex shrink-0 items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${healthBadgeVariant(animal.healthStatus)}`,
                      children: animal.healthStatus
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "icon",
                      variant: "ghost",
                      className: "h-7 w-7",
                      onClick: (e) => {
                        e.stopPropagation();
                        setEditTarget(animal);
                      },
                      "data-ocid": `livestock.edit_button.${idx + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(SquarePen, { className: "h-3.5 w-3.5" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "icon",
                      variant: "ghost",
                      className: "h-7 w-7 text-destructive hover:bg-destructive/10 hover:text-destructive",
                      onClick: (e) => {
                        e.stopPropagation();
                        setDeleteTarget(animal.id);
                      },
                      "data-ocid": `livestock.delete_button.${idx + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ChevronDown,
                    {
                      className: `h-4 w-4 text-muted-foreground transition-transform ${selectedId === animal.id ? "rotate-180" : ""}`
                    }
                  )
                ] })
              ] })
            },
            String(animal.id)
          )) })
        ]
      }
    ),
    selectedId != null && selectedLivestock && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full rounded-xl border border-border bg-card overflow-hidden md:w-1/2 lg:w-2/5 flex flex-col", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      DetailPanel,
      {
        livestock: selectedLivestock,
        healthRecords,
        isLoadingRecords,
        onAddRecord: () => setShowHealthForm(true),
        onClose: () => setSelectedId(null),
        t
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: showAddModal, onOpenChange: setShowAddModal, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-lg", "data-ocid": "livestock.add.dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: t("addLivestock") }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        LivestockForm,
        {
          onSubmit: (data) => addMutation.mutate(data),
          onCancel: () => setShowAddModal(false),
          isSaving: addMutation.isPending,
          t
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: editTarget != null,
        onOpenChange: (o) => {
          if (!o) setEditTarget(null);
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-lg", "data-ocid": "livestock.edit.dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display", children: [
            t("edit"),
            " ",
            editTarget == null ? void 0 : editTarget.animalType
          ] }) }),
          editTarget && /* @__PURE__ */ jsxRuntimeExports.jsx(
            LivestockForm,
            {
              initial: editTarget,
              onSubmit: (data) => updateMutation.mutate({ id: editTarget.id, input: data }),
              onCancel: () => setEditTarget(null),
              isSaving: updateMutation.isPending,
              t
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: showHealthForm,
        onOpenChange: (o) => {
          if (!o) setShowHealthForm(false);
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "max-w-lg",
            "data-ocid": "livestock.health_record.dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: t("addHealthRecord") }) }),
              selectedId != null && /* @__PURE__ */ jsxRuntimeExports.jsx(
                HealthRecordForm,
                {
                  livestockId: selectedId,
                  onSubmit: (data) => addHealthMutation.mutate(data),
                  onCancel: () => setShowHealthForm(false),
                  isSaving: addHealthMutation.isPending,
                  t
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
        open: deleteTarget != null,
        onOpenChange: (o) => {
          if (!o) setDeleteTarget(null);
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "livestock.delete.dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: t("confirmDelete") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { children: t("areYouSure") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "livestock.delete.cancel_button", children: t("cancel") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                onClick: () => deleteTarget != null && deleteMutation.mutate(deleteTarget),
                "data-ocid": "livestock.delete.confirm_button",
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
  LivestockPage as default
};
