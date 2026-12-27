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
import { Card, CardContent } from "@/components/ui/card";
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
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  AlertTriangle,
  Calendar,
  CheckSquare,
  ChevronDown,
  Clock,
  Edit2,
  Loader2,
  Plus,
  Trash2,
  User,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Priority, Role, TaskStatus } from "../backend";
import { useAuth } from "../hooks/useAuth";
import { useLanguage } from "../hooks/useLanguage";
import { useActor } from "../lib/backend";
import type { TranslationKey } from "../lib/i18n";
import type { AddTaskInput, TaskView, UpdateTaskInput, UserId } from "../types";

// ── helpers ──────────────────────────────────────────────────────────────────

function tsToDateStr(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-CA");
}

function isOverdue(task: TaskView): boolean {
  if (task.status === TaskStatus.Completed) return false;
  return Number(task.dueDate) / 1_000_000 < Date.now();
}

function priorityColor(p: Priority) {
  if (p === Priority.High)
    return "bg-destructive/10 text-destructive border-destructive/30";
  if (p === Priority.Medium)
    return "bg-accent/15 text-accent-foreground border-accent/30";
  return "bg-muted text-muted-foreground border-border";
}

function statusColor(s: TaskStatus) {
  if (s === TaskStatus.Completed)
    return "bg-primary/10 text-primary border-primary/20";
  if (s === TaskStatus.InProgress)
    return "bg-accent/15 text-accent-foreground border-accent/30";
  return "bg-muted text-muted-foreground border-border";
}

function priorityLabel(p: Priority, t: (k: TranslationKey) => string) {
  if (p === Priority.High) return t("high");
  if (p === Priority.Medium) return t("medium");
  return t("low");
}

type FilterTab = "all" | TaskStatus;

// ── hooks ─────────────────────────────────────────────────────────────────────

function useTasks(isManager: boolean) {
  const { actor, isFetching } = useActor();
  return useQuery<TaskView[]>({
    queryKey: isManager ? ["tasks"] : ["myTasks"],
    queryFn: async () => {
      if (!actor) return [];
      return isManager ? actor.listTasks() : actor.listMyTasks();
    },
    enabled: !!actor && !isFetching,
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
    enabled: !!actor && !isFetching,
  });
}

// ── TaskForm ──────────────────────────────────────────────────────────────────

interface TaskFormProps {
  task?: TaskView;
  users: Array<{ id: UserId; name: string }>;
  onSubmit: (data: AddTaskInput | UpdateTaskInput) => void;
  isPending: boolean;
  t: (k: TranslationKey) => string;
}

function TaskForm({ task, users, onSubmit, isPending, t }: TaskFormProps) {
  const [title, setTitle] = useState(task?.title ?? "");
  const [description, setDescription] = useState(task?.description ?? "");
  const [notes, setNotes] = useState(task?.notes ?? "");
  const [priority, setPriority] = useState<Priority>(
    task?.priority ?? Priority.Medium,
  );
  const [dueDate, setDueDate] = useState(task ? tsToDateStr(task.dueDate) : "");
  const [assignedTo, setAssignedTo] = useState<string>(
    task?.assignedTo?.toString() ?? users[0]?.id?.toString() ?? "",
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const dueDateTs = BigInt(new Date(dueDate).getTime() * 1_000_000);
    const targetUser = users.find((u) => u.id.toString() === assignedTo);
    if (!targetUser) return;
    onSubmit({
      title,
      description,
      notes,
      priority,
      dueDate: dueDateTs,
      assignedTo: targetUser.id,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="task-title">{t("title")}</Label>
        <Input
          id="task-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          data-ocid="task_form.title.input"
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="task-description">{t("description")}</Label>
        <Textarea
          id="task-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          data-ocid="task_form.description.textarea"
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="task-notes">{t("notes")}</Label>
        <Textarea
          id="task-notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={2}
          data-ocid="task_form.notes.textarea"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="task-priority">{t("priority")}</Label>
          <Select
            value={priority}
            onValueChange={(v) => setPriority(v as Priority)}
          >
            <SelectTrigger
              id="task-priority"
              data-ocid="task_form.priority.select"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={Priority.High}>{t("high")}</SelectItem>
              <SelectItem value={Priority.Medium}>{t("medium")}</SelectItem>
              <SelectItem value={Priority.Low}>{t("low")}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="task-due">{t("dueDate")}</Label>
          <Input
            id="task-due"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            required
            data-ocid="task_form.due_date.input"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="task-assigned">{t("assignedTo")}</Label>
        <Select value={assignedTo} onValueChange={setAssignedTo}>
          <SelectTrigger
            id="task-assigned"
            data-ocid="task_form.assigned_to.select"
          >
            <SelectValue placeholder={t("assignedTo")} />
          </SelectTrigger>
          <SelectContent>
            {users.map((u) => (
              <SelectItem key={u.id.toString()} value={u.id.toString()}>
                {u.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button
          type="submit"
          disabled={isPending}
          data-ocid="task_form.submit_button"
        >
          {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
          {task ? t("save") : t("addTask")}
        </Button>
      </div>
    </form>
  );
}

// ── StatusBadge ───────────────────────────────────────────────────────────────

function StatusSelect({
  task,
  t,
}: {
  task: TaskView;
  t: (k: TranslationKey) => string;
}) {
  const { actor } = useActor();
  const qc = useQueryClient();
  const mutation = useMutation({
    mutationFn: async (status: TaskStatus) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateTaskStatus(task.id, status);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["tasks"] });
      qc.invalidateQueries({ queryKey: ["myTasks"] });
      toast.success("Status updated");
    },
    onError: () => toast.error("Failed to update status"),
  });

  return (
    <div className="relative inline-flex items-center">
      <select
        value={task.status}
        onChange={(e) => mutation.mutate(e.target.value as TaskStatus)}
        disabled={mutation.isPending}
        className={`appearance-none rounded-full border px-3 py-0.5 pr-7 text-xs font-medium cursor-pointer focus:outline-none focus:ring-2 focus:ring-ring transition-smooth ${statusColor(task.status)}`}
        data-ocid={`task.status_select.${task.id}`}
      >
        <option value={TaskStatus.Pending}>{t("pending")}</option>
        <option value={TaskStatus.InProgress}>{t("inProgress")}</option>
        <option value={TaskStatus.Completed}>{t("completed")}</option>
      </select>
      {mutation.isPending ? (
        <Loader2 className="pointer-events-none absolute right-1.5 h-3 w-3 animate-spin" />
      ) : (
        <ChevronDown className="pointer-events-none absolute right-1.5 h-3 w-3 opacity-60" />
      )}
    </div>
  );
}

// ── TaskCard ──────────────────────────────────────────────────────────────────

interface TaskCardProps {
  task: TaskView;
  index: number;
  canManage: boolean;
  users: Array<{ id: UserId; name: string }>;
  t: (k: TranslationKey) => string;
  onEdit: (task: TaskView) => void;
  onDelete: (task: TaskView) => void;
}

function TaskCard({
  task,
  index,
  canManage,
  users,
  t,
  onEdit,
  onDelete,
}: TaskCardProps) {
  const overdue = isOverdue(task);
  const assignee = users.find(
    (u) => u.id.toString() === task.assignedTo.toString(),
  );
  const dueDateStr = tsToDateStr(task.dueDate);

  return (
    <div
      className={`rounded-xl border bg-card p-4 transition-smooth hover:shadow-md flex flex-col gap-3 ${overdue ? "border-destructive/40" : "border-border"}`}
      data-ocid={`tasks.item.${index}`}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            {overdue && (
              <span className="inline-flex items-center gap-1 rounded-full bg-destructive/10 border border-destructive/30 px-2 py-0.5 text-xs font-medium text-destructive">
                <AlertTriangle className="h-3 w-3" />
                Overdue
              </span>
            )}
            <Badge
              variant="outline"
              className={`rounded-full text-xs font-medium ${priorityColor(task.priority)}`}
            >
              {priorityLabel(task.priority, t)}
            </Badge>
          </div>
          <h3 className="mt-1.5 font-display font-semibold text-foreground leading-snug line-clamp-2">
            {task.title}
          </h3>
          {task.description && (
            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
              {task.description}
            </p>
          )}
        </div>

        {canManage && (
          <div className="flex items-center gap-1 shrink-0">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-foreground"
              onClick={() => onEdit(task)}
              data-ocid={`tasks.edit_button.${index}`}
            >
              <Edit2 className="h-3.5 w-3.5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-destructive"
              onClick={() => onDelete(task)}
              data-ocid={`tasks.delete_button.${index}`}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
        )}
      </div>

      {/* Meta row */}
      <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <Calendar className="h-3.5 w-3.5" />
          <span className={overdue ? "text-destructive font-medium" : ""}>
            {dueDateStr}
          </span>
        </span>
        {assignee && (
          <span className="flex items-center gap-1">
            <User className="h-3.5 w-3.5" />
            {assignee.name}
          </span>
        )}
      </div>

      {/* Status */}
      <div className="flex items-center justify-between pt-1 border-t border-border">
        <span className="text-xs text-muted-foreground flex items-center gap-1">
          <Clock className="h-3 w-3" />
          {t("status")}
        </span>
        <StatusSelect task={task} t={t} />
      </div>
    </div>
  );
}

// ── TasksPage (main) ──────────────────────────────────────────────────────────

export default function TasksPage() {
  const { t } = useLanguage();
  const { role } = useAuth();
  const { actor } = useActor();
  const qc = useQueryClient();

  const canManage = role === Role.Admin || role === Role.Manager;

  const { data: tasks = [], isLoading } = useTasks(canManage);
  const { data: allUsers = [] } = useUsers();

  // Users selectable for assignment (all users list)
  const users = allUsers.map((u) => ({ id: u.id, name: u.name }));

  // Filter + search state
  const [filterTab, setFilterTab] = useState<FilterTab>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [priorityFilter, setPriorityFilter] = useState<Priority | "all">("all");

  // Dialog state
  const [showForm, setShowForm] = useState(false);
  const [editTask, setEditTask] = useState<TaskView | null>(null);
  const [deleteTask, setDeleteTask] = useState<TaskView | null>(null);

  // Mutations
  const addMutation = useMutation({
    mutationFn: async (input: AddTaskInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addTask(input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["tasks"] });
      qc.invalidateQueries({ queryKey: ["myTasks"] });
      setShowForm(false);
      toast.success("Task created successfully");
    },
    onError: () => toast.error("Failed to create task"),
  });

  const updateMutation = useMutation({
    mutationFn: async ({
      id,
      input,
    }: {
      id: bigint;
      input: UpdateTaskInput;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateTask(id, input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["tasks"] });
      qc.invalidateQueries({ queryKey: ["myTasks"] });
      setEditTask(null);
      toast.success("Task updated successfully");
    },
    onError: () => toast.error("Failed to update task"),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteTask(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["tasks"] });
      qc.invalidateQueries({ queryKey: ["myTasks"] });
      setDeleteTask(null);
      toast.success("Task deleted");
    },
    onError: () => toast.error("Failed to delete task"),
  });

  // Derived counts
  const counts = {
    all: tasks.length,
    [TaskStatus.Pending]: tasks.filter((t) => t.status === TaskStatus.Pending)
      .length,
    [TaskStatus.InProgress]: tasks.filter(
      (t) => t.status === TaskStatus.InProgress,
    ).length,
    [TaskStatus.Completed]: tasks.filter(
      (t) => t.status === TaskStatus.Completed,
    ).length,
  };

  const overdueCount = tasks.filter(isOverdue).length;

  // Filtered tasks
  const filtered = tasks.filter((task) => {
    if (filterTab !== "all" && task.status !== filterTab) return false;
    if (priorityFilter !== "all" && task.priority !== priorityFilter)
      return false;
    if (
      searchQuery &&
      !task.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !task.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
      return false;
    return true;
  });

  return (
    <div className="space-y-6" data-ocid="tasks.page">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
            <CheckSquare className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              {t("tasks")}
            </h1>
            {overdueCount > 0 && (
              <p className="text-xs text-destructive font-medium flex items-center gap-1 mt-0.5">
                <AlertTriangle className="h-3 w-3" />
                {overdueCount} overdue task{overdueCount > 1 ? "s" : ""}
              </p>
            )}
          </div>
        </div>
        {canManage && (
          <Button
            onClick={() => setShowForm(true)}
            className="gap-2"
            data-ocid="tasks.add_button"
          >
            <Plus className="h-4 w-4" />
            {t("addTask")}
          </Button>
        )}
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "All", value: counts.all, tab: "all" as FilterTab },
          {
            label: t("pending"),
            value: counts[TaskStatus.Pending],
            tab: TaskStatus.Pending as FilterTab,
          },
          {
            label: t("inProgress"),
            value: counts[TaskStatus.InProgress],
            tab: TaskStatus.InProgress as FilterTab,
          },
          {
            label: t("completed"),
            value: counts[TaskStatus.Completed],
            tab: TaskStatus.Completed as FilterTab,
          },
        ].map(({ label, value, tab }, i) => (
          <button
            type="button"
            key={tab}
            onClick={() => setFilterTab(tab)}
            className={`rounded-xl border p-3 text-left transition-smooth hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-ring ${filterTab === tab ? "border-primary/40 bg-primary/5" : "border-border bg-card"}`}
            data-ocid={`tasks.stat_card.${i + 1}`}
          >
            <p className="text-2xl font-bold font-display text-foreground">
              {value}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
          </button>
        ))}
      </div>

      {/* Filters */}
      <Card className="border-border">
        <CardContent className="pt-4 pb-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Input
              placeholder={t("search")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="sm:max-w-xs"
              data-ocid="tasks.search_input"
            />
            <Select
              value={priorityFilter}
              onValueChange={(v) => setPriorityFilter(v as Priority | "all")}
            >
              <SelectTrigger
                className="sm:w-40"
                data-ocid="tasks.priority_filter.select"
              >
                <SelectValue placeholder={t("priority")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priorities</SelectItem>
                <SelectItem value={Priority.High}>{t("high")}</SelectItem>
                <SelectItem value={Priority.Medium}>{t("medium")}</SelectItem>
                <SelectItem value={Priority.Low}>{t("low")}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Status tabs */}
      <Tabs
        value={filterTab}
        onValueChange={(v) => setFilterTab(v as FilterTab)}
      >
        <TabsList className="bg-muted/50" data-ocid="tasks.filter.tab">
          <TabsTrigger value="all">All ({counts.all})</TabsTrigger>
          <TabsTrigger value={TaskStatus.Pending}>
            {t("pending")} ({counts[TaskStatus.Pending]})
          </TabsTrigger>
          <TabsTrigger value={TaskStatus.InProgress}>
            {t("inProgress")} ({counts[TaskStatus.InProgress]})
          </TabsTrigger>
          <TabsTrigger value={TaskStatus.Completed}>
            {t("completed")} ({counts[TaskStatus.Completed]})
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Task grid */}
      {isLoading ? (
        <div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          data-ocid="tasks.loading_state"
        >
          {["s1", "s2", "s3", "s4", "s5", "s6"].map((k) => (
            <Skeleton key={k} className="h-44 rounded-xl" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/30 py-16 text-center"
          data-ocid="tasks.empty_state"
        >
          <CheckSquare className="h-10 w-10 text-muted-foreground/40 mb-3" />
          <p className="text-lg font-display font-semibold text-muted-foreground">
            {searchQuery || priorityFilter !== "all" || filterTab !== "all"
              ? "No matching tasks"
              : t("noRecordsFound")}
          </p>
          {canManage && filterTab === "all" && !searchQuery && (
            <Button
              variant="outline"
              size="sm"
              className="mt-4 gap-2"
              onClick={() => setShowForm(true)}
              data-ocid="tasks.empty_state_add_button"
            >
              <Plus className="h-4 w-4" />
              {t("addTask")}
            </Button>
          )}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((task, i) => (
            <TaskCard
              key={task.id.toString()}
              task={task}
              index={i + 1}
              canManage={canManage}
              users={users}
              t={t}
              onEdit={setEditTask}
              onDelete={setDeleteTask}
            />
          ))}
        </div>
      )}

      {/* Add task dialog */}
      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="max-w-md" data-ocid="tasks.dialog">
          <DialogHeader>
            <DialogTitle className="font-display">{t("addTask")}</DialogTitle>
          </DialogHeader>
          <TaskForm
            users={users}
            onSubmit={(data) => addMutation.mutate(data as AddTaskInput)}
            isPending={addMutation.isPending}
            t={t}
          />
        </DialogContent>
      </Dialog>

      {/* Edit task dialog */}
      <Dialog open={!!editTask} onOpenChange={() => setEditTask(null)}>
        <DialogContent className="max-w-md" data-ocid="tasks.edit_dialog">
          <DialogHeader>
            <DialogTitle className="font-display">
              {t("edit")} {t("tasks")}
            </DialogTitle>
          </DialogHeader>
          {editTask && (
            <TaskForm
              task={editTask}
              users={users}
              onSubmit={(data) =>
                updateMutation.mutate({
                  id: editTask.id,
                  input: data as UpdateTaskInput,
                })
              }
              isPending={updateMutation.isPending}
              t={t}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Delete confirmation */}
      <AlertDialog open={!!deleteTask} onOpenChange={() => setDeleteTask(null)}>
        <AlertDialogContent data-ocid="tasks.delete_dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>{t("confirmDelete")}</AlertDialogTitle>
            <AlertDialogDescription>
              {t("areYouSure")}
              {deleteTask && (
                <span className="mt-1 block font-medium text-foreground">
                  "{deleteTask.title}"
                </span>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="tasks.cancel_button">
              {t("cancel")}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteTask && deleteMutation.mutate(deleteTask.id)}
              disabled={deleteMutation.isPending}
              className="bg-destructive hover:bg-destructive/90"
              data-ocid="tasks.confirm_button"
            >
              {deleteMutation.isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              {t("delete")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
