import { c as createLucideIcon, u as useLanguage, a as useAuth, k as useActor, l as useQueryClient, R as Role, r as reactExports, n as useMutation, h as TaskStatus, j as jsxRuntimeExports, J as SquareCheckBig, o as Button, C as Card, b as CardContent, I as Input, q as Select, s as SelectTrigger, t as SelectValue, v as SelectContent, w as SelectItem, K as Priority, z as ue, m as useQuery, B as Badge, U as User, y as Label, x as ChevronDown } from "./index-DdNgYHzs.js";
import { P as Plus, D as Dialog, h as DialogContent, i as DialogHeader, j as DialogTitle, A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction, T as Trash2, k as Textarea } from "./textarea-D1Ac4veT.js";
import { S as Skeleton } from "./skeleton-UKmorlJ2.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, P as Pen } from "./tabs-D6QdBB-6.js";
import { T as TriangleAlert } from "./triangle-alert-Dx1tNlq-.js";
import { L as LoaderCircle } from "./loader-circle-D7iD1s3P.js";
import { C as Calendar } from "./calendar-DwM2rcK8.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode);
function tsToDateStr(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-CA");
}
function isOverdue(task) {
  if (task.status === TaskStatus.Completed) return false;
  return Number(task.dueDate) / 1e6 < Date.now();
}
function priorityColor(p) {
  if (p === Priority.High)
    return "bg-destructive/10 text-destructive border-destructive/30";
  if (p === Priority.Medium)
    return "bg-accent/15 text-accent-foreground border-accent/30";
  return "bg-muted text-muted-foreground border-border";
}
function statusColor(s) {
  if (s === TaskStatus.Completed)
    return "bg-primary/10 text-primary border-primary/20";
  if (s === TaskStatus.InProgress)
    return "bg-accent/15 text-accent-foreground border-accent/30";
  return "bg-muted text-muted-foreground border-border";
}
function priorityLabel(p, t) {
  if (p === Priority.High) return t("high");
  if (p === Priority.Medium) return t("medium");
  return t("low");
}
function useTasks(isManager) {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: isManager ? ["tasks"] : ["myTasks"],
    queryFn: async () => {
      if (!actor) return [];
      return isManager ? actor.listTasks() : actor.listMyTasks();
    },
    enabled: !!actor && !isFetching
  });
}
function useUsers() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listUsers();
    },
    enabled: !!actor && !isFetching
  });
}
function TaskForm({ task, users, onSubmit, isPending, t }) {
  var _a, _b, _c;
  const [title, setTitle] = reactExports.useState((task == null ? void 0 : task.title) ?? "");
  const [description, setDescription] = reactExports.useState((task == null ? void 0 : task.description) ?? "");
  const [notes, setNotes] = reactExports.useState((task == null ? void 0 : task.notes) ?? "");
  const [priority, setPriority] = reactExports.useState(
    (task == null ? void 0 : task.priority) ?? Priority.Medium
  );
  const [dueDate, setDueDate] = reactExports.useState(task ? tsToDateStr(task.dueDate) : "");
  const [assignedTo, setAssignedTo] = reactExports.useState(
    ((_a = task == null ? void 0 : task.assignedTo) == null ? void 0 : _a.toString()) ?? ((_c = (_b = users[0]) == null ? void 0 : _b.id) == null ? void 0 : _c.toString()) ?? ""
  );
  const handleSubmit = (e) => {
    e.preventDefault();
    const dueDateTs = BigInt(new Date(dueDate).getTime() * 1e6);
    const targetUser = users.find((u) => u.id.toString() === assignedTo);
    if (!targetUser) return;
    onSubmit({
      title,
      description,
      notes,
      priority,
      dueDate: dueDateTs,
      assignedTo: targetUser.id
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "task-title", children: t("title") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "task-title",
          value: title,
          onChange: (e) => setTitle(e.target.value),
          required: true,
          "data-ocid": "task_form.title.input"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "task-description", children: t("description") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Textarea,
        {
          id: "task-description",
          value: description,
          onChange: (e) => setDescription(e.target.value),
          rows: 3,
          "data-ocid": "task_form.description.textarea"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "task-notes", children: t("notes") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Textarea,
        {
          id: "task-notes",
          value: notes,
          onChange: (e) => setNotes(e.target.value),
          rows: 2,
          "data-ocid": "task_form.notes.textarea"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "task-priority", children: t("priority") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: priority,
            onValueChange: (v) => setPriority(v),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  id: "task-priority",
                  "data-ocid": "task_form.priority.select",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: Priority.High, children: t("high") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: Priority.Medium, children: t("medium") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: Priority.Low, children: t("low") })
              ] })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "task-due", children: t("dueDate") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "task-due",
            type: "date",
            value: dueDate,
            onChange: (e) => setDueDate(e.target.value),
            required: true,
            "data-ocid": "task_form.due_date.input"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "task-assigned", children: t("assignedTo") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: assignedTo, onValueChange: setAssignedTo, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SelectTrigger,
          {
            id: "task-assigned",
            "data-ocid": "task_form.assigned_to.select",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: t("assignedTo") })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: users.map((u) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: u.id.toString(), children: u.name }, u.id.toString())) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end gap-2 pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        type: "submit",
        disabled: isPending,
        "data-ocid": "task_form.submit_button",
        children: [
          isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }) : null,
          task ? t("save") : t("addTask")
        ]
      }
    ) })
  ] });
}
function StatusSelect({
  task,
  t
}) {
  const { actor } = useActor();
  const qc = useQueryClient();
  const mutation = useMutation({
    mutationFn: async (status) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateTaskStatus(task.id, status);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["tasks"] });
      qc.invalidateQueries({ queryKey: ["myTasks"] });
      ue.success("Status updated");
    },
    onError: () => ue.error("Failed to update status")
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative inline-flex items-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "select",
      {
        value: task.status,
        onChange: (e) => mutation.mutate(e.target.value),
        disabled: mutation.isPending,
        className: `appearance-none rounded-full border px-3 py-0.5 pr-7 text-xs font-medium cursor-pointer focus:outline-none focus:ring-2 focus:ring-ring transition-smooth ${statusColor(task.status)}`,
        "data-ocid": `task.status_select.${task.id}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: TaskStatus.Pending, children: t("pending") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: TaskStatus.InProgress, children: t("inProgress") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: TaskStatus.Completed, children: t("completed") })
        ]
      }
    ),
    mutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "pointer-events-none absolute right-1.5 h-3 w-3 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "pointer-events-none absolute right-1.5 h-3 w-3 opacity-60" })
  ] });
}
function TaskCard({
  task,
  index,
  canManage,
  users,
  t,
  onEdit,
  onDelete
}) {
  const overdue = isOverdue(task);
  const assignee = users.find(
    (u) => u.id.toString() === task.assignedTo.toString()
  );
  const dueDateStr = tsToDateStr(task.dueDate);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `rounded-xl border bg-card p-4 transition-smooth hover:shadow-md flex flex-col gap-3 ${overdue ? "border-destructive/40" : "border-border"}`,
      "data-ocid": `tasks.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
              overdue && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 rounded-full bg-destructive/10 border border-destructive/30 px-2 py-0.5 text-xs font-medium text-destructive", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-3 w-3" }),
                "Overdue"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: `rounded-full text-xs font-medium ${priorityColor(task.priority)}`,
                  children: priorityLabel(task.priority, t)
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-1.5 font-display font-semibold text-foreground leading-snug line-clamp-2", children: task.title }),
            task.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground line-clamp-2", children: task.description })
          ] }),
          canManage && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                className: "h-8 w-8 text-muted-foreground hover:text-foreground",
                onClick: () => onEdit(task),
                "data-ocid": `tasks.edit_button.${index}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "h-3.5 w-3.5" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                className: "h-8 w-8 text-muted-foreground hover:text-destructive",
                onClick: () => onDelete(task),
                "data-ocid": `tasks.delete_button.${index}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3.5 w-3.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: overdue ? "text-destructive font-medium" : "", children: dueDateStr })
          ] }),
          assignee && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-3.5 w-3.5" }),
            assignee.name
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-1 border-t border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3 w-3" }),
            t("status")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatusSelect, { task, t })
        ] })
      ]
    }
  );
}
function TasksPage() {
  const { t } = useLanguage();
  const { role } = useAuth();
  const { actor } = useActor();
  const qc = useQueryClient();
  const canManage = role === Role.Admin || role === Role.Manager;
  const { data: tasks = [], isLoading } = useTasks(canManage);
  const { data: allUsers = [] } = useUsers();
  const users = allUsers.map((u) => ({ id: u.id, name: u.name }));
  const [filterTab, setFilterTab] = reactExports.useState("all");
  const [searchQuery, setSearchQuery] = reactExports.useState("");
  const [priorityFilter, setPriorityFilter] = reactExports.useState("all");
  const [showForm, setShowForm] = reactExports.useState(false);
  const [editTask, setEditTask] = reactExports.useState(null);
  const [deleteTask, setDeleteTask] = reactExports.useState(null);
  const addMutation = useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addTask(input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["tasks"] });
      qc.invalidateQueries({ queryKey: ["myTasks"] });
      setShowForm(false);
      ue.success("Task created successfully");
    },
    onError: () => ue.error("Failed to create task")
  });
  const updateMutation = useMutation({
    mutationFn: async ({
      id,
      input
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateTask(id, input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["tasks"] });
      qc.invalidateQueries({ queryKey: ["myTasks"] });
      setEditTask(null);
      ue.success("Task updated successfully");
    },
    onError: () => ue.error("Failed to update task")
  });
  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteTask(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["tasks"] });
      qc.invalidateQueries({ queryKey: ["myTasks"] });
      setDeleteTask(null);
      ue.success("Task deleted");
    },
    onError: () => ue.error("Failed to delete task")
  });
  const counts = {
    all: tasks.length,
    [TaskStatus.Pending]: tasks.filter((t2) => t2.status === TaskStatus.Pending).length,
    [TaskStatus.InProgress]: tasks.filter(
      (t2) => t2.status === TaskStatus.InProgress
    ).length,
    [TaskStatus.Completed]: tasks.filter(
      (t2) => t2.status === TaskStatus.Completed
    ).length
  };
  const overdueCount = tasks.filter(isOverdue).length;
  const filtered = tasks.filter((task) => {
    if (filterTab !== "all" && task.status !== filterTab) return false;
    if (priorityFilter !== "all" && task.priority !== priorityFilter)
      return false;
    if (searchQuery && !task.title.toLowerCase().includes(searchQuery.toLowerCase()) && !task.description.toLowerCase().includes(searchQuery.toLowerCase()))
      return false;
    return true;
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "tasks.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SquareCheckBig, { className: "h-5 w-5 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: t("tasks") }),
          overdueCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-destructive font-medium flex items-center gap-1 mt-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-3 w-3" }),
            overdueCount,
            " overdue task",
            overdueCount > 1 ? "s" : ""
          ] })
        ] })
      ] }),
      canManage && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: () => setShowForm(true),
          className: "gap-2",
          "data-ocid": "tasks.add_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
            t("addTask")
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3 sm:grid-cols-4", children: [
      { label: "All", value: counts.all, tab: "all" },
      {
        label: t("pending"),
        value: counts[TaskStatus.Pending],
        tab: TaskStatus.Pending
      },
      {
        label: t("inProgress"),
        value: counts[TaskStatus.InProgress],
        tab: TaskStatus.InProgress
      },
      {
        label: t("completed"),
        value: counts[TaskStatus.Completed],
        tab: TaskStatus.Completed
      }
    ].map(({ label, value, tab }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => setFilterTab(tab),
        className: `rounded-xl border p-3 text-left transition-smooth hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-ring ${filterTab === tab ? "border-primary/40 bg-primary/5" : "border-border bg-card"}`,
        "data-ocid": `tasks.stat_card.${i + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold font-display text-foreground", children: value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: label })
        ]
      },
      tab
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-4 pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 sm:flex-row sm:items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          placeholder: t("search"),
          value: searchQuery,
          onChange: (e) => setSearchQuery(e.target.value),
          className: "sm:max-w-xs",
          "data-ocid": "tasks.search_input"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Select,
        {
          value: priorityFilter,
          onValueChange: (v) => setPriorityFilter(v),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SelectTrigger,
              {
                className: "sm:w-40",
                "data-ocid": "tasks.priority_filter.select",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: t("priority") })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Priorities" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: Priority.High, children: t("high") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: Priority.Medium, children: t("medium") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: Priority.Low, children: t("low") })
            ] })
          ]
        }
      )
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Tabs,
      {
        value: filterTab,
        onValueChange: (v) => setFilterTab(v),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "bg-muted/50", "data-ocid": "tasks.filter.tab", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: "all", children: [
            "All (",
            counts.all,
            ")"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: TaskStatus.Pending, children: [
            t("pending"),
            " (",
            counts[TaskStatus.Pending],
            ")"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: TaskStatus.InProgress, children: [
            t("inProgress"),
            " (",
            counts[TaskStatus.InProgress],
            ")"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: TaskStatus.Completed, children: [
            t("completed"),
            " (",
            counts[TaskStatus.Completed],
            ")"
          ] })
        ] })
      }
    ),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
        "data-ocid": "tasks.loading_state",
        children: ["s1", "s2", "s3", "s4", "s5", "s6"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-44 rounded-xl" }, k))
      }
    ) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/30 py-16 text-center",
        "data-ocid": "tasks.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SquareCheckBig, { className: "h-10 w-10 text-muted-foreground/40 mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-display font-semibold text-muted-foreground", children: searchQuery || priorityFilter !== "all" || filterTab !== "all" ? "No matching tasks" : t("noRecordsFound") }),
          canManage && filterTab === "all" && !searchQuery && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "mt-4 gap-2",
              onClick: () => setShowForm(true),
              "data-ocid": "tasks.empty_state_add_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
                t("addTask")
              ]
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3", children: filtered.map((task, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      TaskCard,
      {
        task,
        index: i + 1,
        canManage,
        users,
        t,
        onEdit: setEditTask,
        onDelete: setDeleteTask
      },
      task.id.toString()
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: showForm, onOpenChange: setShowForm, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-md", "data-ocid": "tasks.dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: t("addTask") }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        TaskForm,
        {
          users,
          onSubmit: (data) => addMutation.mutate(data),
          isPending: addMutation.isPending,
          t
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: !!editTask, onOpenChange: () => setEditTask(null), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-md", "data-ocid": "tasks.edit_dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display", children: [
        t("edit"),
        " ",
        t("tasks")
      ] }) }),
      editTask && /* @__PURE__ */ jsxRuntimeExports.jsx(
        TaskForm,
        {
          task: editTask,
          users,
          onSubmit: (data) => updateMutation.mutate({
            id: editTask.id,
            input: data
          }),
          isPending: updateMutation.isPending,
          t
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialog, { open: !!deleteTask, onOpenChange: () => setDeleteTask(null), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "tasks.delete_dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: t("confirmDelete") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogDescription, { children: [
          t("areYouSure"),
          deleteTask && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mt-1 block font-medium text-foreground", children: [
            '"',
            deleteTask.title,
            '"'
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "tasks.cancel_button", children: t("cancel") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          AlertDialogAction,
          {
            onClick: () => deleteTask && deleteMutation.mutate(deleteTask.id),
            disabled: deleteMutation.isPending,
            className: "bg-destructive hover:bg-destructive/90",
            "data-ocid": "tasks.confirm_button",
            children: [
              deleteMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }) : null,
              t("delete")
            ]
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  TasksPage as default
};
