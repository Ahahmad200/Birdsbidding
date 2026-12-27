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
import { Textarea } from "@/components/ui/textarea";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Beef,
  ChevronDown,
  ClipboardList,
  Edit,
  Plus,
  Search,
  Syringe,
  Trash2,
  X,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { HealthStatus } from "../backend";
import { type TranslationKey, useLanguage } from "../hooks/useLanguage";
import { useActor } from "../lib/backend";
import type {
  AddHealthRecordInput,
  AddLivestockInput,
  HealthRecord,
  LivestockView,
  UpdateLivestockInput,
} from "../types/index";

type TFunc = (key: TranslationKey) => string;

// ── helpers ────────────────────────────────────────────────────────────────────

function healthBadgeVariant(status: HealthStatus): string {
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

function formatTs(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString();
}

const ANIMAL_TYPES = [
  "Cattle",
  "Goat",
  "Sheep",
  "Pig",
  "Poultry",
  "Horse",
  "Rabbit",
  "Other",
];
const EVENT_TYPES = [
  "Vaccination",
  "Treatment",
  "Check-up",
  "Surgery",
  "Injury",
  "Illness",
  "Birth",
  "Other",
];

// ── sub-components ─────────────────────────────────────────────────────────────

interface LivestockFormProps {
  initial?: LivestockView;
  onSubmit: (data: AddLivestockInput) => void;
  onCancel: () => void;
  isSaving: boolean;
  t: TFunc;
}

function LivestockForm({
  initial,
  onSubmit,
  onCancel,
  isSaving,
  t,
}: LivestockFormProps) {
  const [form, setForm] = useState<AddLivestockInput>({
    animalType: initial?.animalType ?? "",
    breed: initial?.breed ?? "",
    age: initial?.age ?? 0,
    weight: initial?.weight ?? 0,
    healthStatus: initial?.healthStatus ?? HealthStatus.Healthy,
    notes: initial?.notes ?? "",
  });

  const set = <K extends keyof AddLivestockInput>(
    k: K,
    v: AddLivestockInput[K],
  ) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.animalType) {
      toast.error("Animal type is required");
      return;
    }
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="ls-animalType">{t("animalType")}</Label>
          <Select
            value={form.animalType}
            onValueChange={(v) => set("animalType", v)}
          >
            <SelectTrigger
              id="ls-animalType"
              data-ocid="livestock.form.animalType.select"
            >
              <SelectValue placeholder={t("animalType")} />
            </SelectTrigger>
            <SelectContent>
              {ANIMAL_TYPES.map((a) => (
                <SelectItem key={a} value={a}>
                  {a}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="ls-breed">{t("breed")}</Label>
          <Input
            id="ls-breed"
            value={form.breed}
            onChange={(e) => set("breed", e.target.value)}
            placeholder="e.g. Friesian"
            data-ocid="livestock.form.breed.input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="ls-age">{t("age")}</Label>
          <Input
            id="ls-age"
            type="number"
            min={0}
            value={form.age}
            onChange={(e) => set("age", Number(e.target.value))}
            data-ocid="livestock.form.age.input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="ls-weight">{t("weight")}</Label>
          <Input
            id="ls-weight"
            type="number"
            min={0}
            step={0.1}
            value={form.weight}
            onChange={(e) => set("weight", Number(e.target.value))}
            data-ocid="livestock.form.weight.input"
          />
        </div>
        <div className="col-span-2 space-y-1.5">
          <Label htmlFor="ls-healthStatus">{t("healthStatus")}</Label>
          <Select
            value={form.healthStatus}
            onValueChange={(v) => set("healthStatus", v as HealthStatus)}
          >
            <SelectTrigger
              id="ls-healthStatus"
              data-ocid="livestock.form.healthStatus.select"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.values(HealthStatus).map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="col-span-2 space-y-1.5">
          <Label htmlFor="ls-notes">{t("notes")}</Label>
          <Textarea
            id="ls-notes"
            rows={2}
            value={form.notes}
            onChange={(e) => set("notes", e.target.value)}
            placeholder="Optional notes..."
            data-ocid="livestock.form.notes.textarea"
          />
        </div>
      </div>
      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          data-ocid="livestock.form.cancel_button"
        >
          {t("cancel")}
        </Button>
        <Button
          type="submit"
          disabled={isSaving}
          data-ocid="livestock.form.submit_button"
        >
          {isSaving ? t("loading") : t("save")}
        </Button>
      </DialogFooter>
    </form>
  );
}

interface HealthRecordFormProps {
  livestockId: bigint;
  onSubmit: (data: AddHealthRecordInput) => void;
  onCancel: () => void;
  isSaving: boolean;
  t: TFunc;
}

function HealthRecordForm({
  livestockId,
  onSubmit,
  onCancel,
  isSaving,
  t,
}: HealthRecordFormProps) {
  const [form, setForm] = useState({
    eventType: "",
    description: "",
    eventDate: new Date().toISOString().slice(0, 10),
    vetNotes: "",
    nextVaccinationDate: "",
  });

  const set = <K extends keyof typeof form>(k: K, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.eventType) {
      toast.error("Event type is required");
      return;
    }
    const input: AddHealthRecordInput = {
      livestockId,
      eventType: form.eventType,
      description: form.description,
      eventDate: BigInt(new Date(form.eventDate).getTime()) * 1_000_000n,
      vetNotes: form.vetNotes,
      nextVaccinationDate: form.nextVaccinationDate
        ? BigInt(new Date(form.nextVaccinationDate).getTime()) * 1_000_000n
        : undefined,
    };
    onSubmit(input);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="hr-eventType">{t("eventType")}</Label>
          <Select
            value={form.eventType}
            onValueChange={(v) => set("eventType", v)}
          >
            <SelectTrigger
              id="hr-eventType"
              data-ocid="livestock.health_form.eventType.select"
            >
              <SelectValue placeholder={t("eventType")} />
            </SelectTrigger>
            <SelectContent>
              {EVENT_TYPES.map((e) => (
                <SelectItem key={e} value={e}>
                  {e}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="hr-eventDate">{t("eventDate")}</Label>
          <Input
            id="hr-eventDate"
            type="date"
            value={form.eventDate}
            onChange={(e) => set("eventDate", e.target.value)}
            data-ocid="livestock.health_form.eventDate.input"
          />
        </div>
        <div className="col-span-2 space-y-1.5">
          <Label htmlFor="hr-description">{t("description")}</Label>
          <Textarea
            id="hr-description"
            rows={2}
            value={form.description}
            onChange={(e) => set("description", e.target.value)}
            data-ocid="livestock.health_form.description.textarea"
          />
        </div>
        <div className="col-span-2 space-y-1.5">
          <Label htmlFor="hr-vetNotes">{t("vetNotes")}</Label>
          <Textarea
            id="hr-vetNotes"
            rows={2}
            value={form.vetNotes}
            onChange={(e) => set("vetNotes", e.target.value)}
            data-ocid="livestock.health_form.vetNotes.textarea"
          />
        </div>
        <div className="col-span-2 space-y-1.5">
          <Label htmlFor="hr-nextVax">{t("nextVaccination")}</Label>
          <Input
            id="hr-nextVax"
            type="date"
            value={form.nextVaccinationDate}
            onChange={(e) => set("nextVaccinationDate", e.target.value)}
            data-ocid="livestock.health_form.nextVaccination.input"
          />
        </div>
      </div>
      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          data-ocid="livestock.health_form.cancel_button"
        >
          {t("cancel")}
        </Button>
        <Button
          type="submit"
          disabled={isSaving}
          data-ocid="livestock.health_form.submit_button"
        >
          {isSaving ? t("loading") : t("save")}
        </Button>
      </DialogFooter>
    </form>
  );
}

interface DetailPanelProps {
  livestock: LivestockView;
  healthRecords: HealthRecord[];
  isLoadingRecords: boolean;
  onAddRecord: () => void;
  onClose: () => void;
  t: TFunc;
}

function DetailPanel({
  livestock,
  healthRecords,
  isLoadingRecords,
  onAddRecord,
  onClose,
  t,
}: DetailPanelProps) {
  return (
    <div className="flex h-full flex-col" data-ocid="livestock.detail.panel">
      {/* header */}
      <div className="flex items-start justify-between border-b border-border bg-card px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
            <Beef className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-display text-lg font-semibold text-foreground">
              {livestock.animalType} — {livestock.breed}
            </p>
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${healthBadgeVariant(livestock.healthStatus)}`}
            >
              {livestock.healthStatus}
            </span>
          </div>
        </div>
        <Button
          size="icon"
          variant="ghost"
          onClick={onClose}
          data-ocid="livestock.detail.close_button"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* stats */}
      <div className="grid grid-cols-3 gap-3 bg-muted/30 p-4">
        {[
          { label: t("age"), value: `${livestock.age} mo` },
          { label: t("weight"), value: `${livestock.weight} kg` },
          { label: "Added", value: formatTs(livestock.createdAt) },
        ].map(({ label, value }) => (
          <div
            key={label}
            className="rounded-lg border border-border bg-card p-3 text-center"
          >
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="mt-0.5 font-semibold text-foreground">{value}</p>
          </div>
        ))}
      </div>

      {livestock.notes && (
        <div className="border-b border-border px-5 py-3">
          <p className="text-xs text-muted-foreground">{t("notes")}</p>
          <p className="mt-0.5 text-sm text-foreground">{livestock.notes}</p>
        </div>
      )}

      {/* health records */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3">
          <h3 className="font-display font-semibold text-foreground">
            {t("healthRecords")}
          </h3>
          <Button
            size="sm"
            onClick={onAddRecord}
            data-ocid="livestock.detail.add_health_record_button"
          >
            <Plus className="mr-1.5 h-3.5 w-3.5" />
            {t("addHealthRecord")}
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 pb-5 space-y-3">
          {isLoadingRecords ? (
            (["a", "b", "c"] as const).map((k) => (
              <Skeleton key={k} className="h-20 w-full rounded-lg" />
            ))
          ) : healthRecords.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border py-10 text-center"
              data-ocid="livestock.health_records.empty_state"
            >
              <ClipboardList className="mb-2 h-8 w-8 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                {t("noRecordsFound")}
              </p>
            </div>
          ) : (
            healthRecords.map((rec, idx) => (
              <div
                key={String(rec.id)}
                className="rounded-lg border border-border bg-card p-4"
                data-ocid={`livestock.health_records.item.${idx + 1}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Syringe className="h-3.5 w-3.5 text-primary" />
                    <span className="font-medium text-foreground">
                      {rec.eventType}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {formatTs(rec.eventDate)}
                  </span>
                </div>
                {rec.description && (
                  <p className="mt-1.5 text-sm text-foreground">
                    {rec.description}
                  </p>
                )}
                {rec.vetNotes && (
                  <p className="mt-1 text-xs text-muted-foreground">
                    <span className="font-medium">{t("vetNotes")}:</span>{" "}
                    {rec.vetNotes}
                  </p>
                )}
                {rec.nextVaccinationDate && (
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-primary">
                    <Syringe className="h-3 w-3" />
                    {t("nextVaccination")}: {formatTs(rec.nextVaccinationDate)}
                  </p>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

// ── main page ──────────────────────────────────────────────────────────────────

export default function LivestockPage() {
  const { t } = useLanguage();
  const { actor, isFetching } = useActor();
  const queryClient = useQueryClient();

  // ui state
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<HealthStatus | "all">("all");
  const [selectedId, setSelectedId] = useState<bigint | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editTarget, setEditTarget] = useState<LivestockView | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<bigint | null>(null);
  const [showHealthForm, setShowHealthForm] = useState(false);

  // queries
  const { data: livestock = [], isLoading } = useQuery<LivestockView[]>({
    queryKey: ["livestock"],
    queryFn: async () => (actor ? actor.listLivestock() : []),
    enabled: !!actor && !isFetching,
  });

  const selectedLivestock = livestock.find((l) => l.id === selectedId) ?? null;

  const { data: healthRecords = [], isLoading: isLoadingRecords } = useQuery<
    HealthRecord[]
  >({
    queryKey: ["healthRecords", selectedId?.toString()],
    queryFn: async () =>
      actor && selectedId != null ? actor.listHealthRecords(selectedId) : [],
    enabled: !!actor && !isFetching && selectedId != null,
  });

  // mutations
  const addMutation = useMutation({
    mutationFn: (input: AddLivestockInput) => actor!.addLivestock(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["livestock"] });
      toast.success("Livestock added successfully");
      setShowAddModal(false);
    },
    onError: () => toast.error("Failed to add livestock"),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, input }: { id: bigint; input: UpdateLivestockInput }) =>
      actor!.updateLivestock(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["livestock"] });
      toast.success("Livestock updated successfully");
      setEditTarget(null);
    },
    onError: () => toast.error("Failed to update livestock"),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: bigint) => actor!.deleteLivestock(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["livestock"] });
      toast.success("Livestock deleted");
      if (selectedId === deleteTarget) setSelectedId(null);
      setDeleteTarget(null);
    },
    onError: () => toast.error("Failed to delete livestock"),
  });

  const addHealthMutation = useMutation({
    mutationFn: (input: AddHealthRecordInput) => actor!.addHealthRecord(input),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["healthRecords", selectedId?.toString()],
      });
      toast.success("Health record added");
      setShowHealthForm(false);
    },
    onError: () => toast.error("Failed to add health record"),
  });

  // filtering
  const filtered = livestock.filter((l) => {
    const matchesSearch =
      l.animalType.toLowerCase().includes(search.toLowerCase()) ||
      l.breed.toLowerCase().includes(search.toLowerCase());
    const matchesStatus =
      filterStatus === "all" || l.healthStatus === filterStatus;
    return matchesSearch && matchesStatus;
  });

  // summary counts
  const counts = Object.values(HealthStatus).reduce<
    Record<HealthStatus, number>
  >(
    (acc, s) => {
      acc[s] = livestock.filter((l) => l.healthStatus === s).length;
      return acc;
    },
    {
      [HealthStatus.Healthy]: 0,
      [HealthStatus.Sick]: 0,
      [HealthStatus.Recovering]: 0,
      [HealthStatus.Deceased]: 0,
    },
  );

  return (
    <div className="flex h-full gap-0 md:gap-6" data-ocid="livestock.page">
      {/* left pane: list */}
      <div
        className={`flex flex-col gap-5 ${selectedId != null ? "hidden md:flex md:w-1/2 lg:w-3/5" : "w-full"}`}
      >
        {/* page header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
              <Beef className="h-5 w-5 text-primary" />
            </div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              {t("livestock")}
            </h1>
          </div>
          <Button
            onClick={() => setShowAddModal(true)}
            data-ocid="livestock.add_button"
          >
            <Plus className="mr-2 h-4 w-4" />
            {t("addLivestock")}
          </Button>
        </div>

        {/* stat chips */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {Object.values(HealthStatus).map((s) => (
            <button
              type="button"
              key={s}
              onClick={() => setFilterStatus(filterStatus === s ? "all" : s)}
              className={`rounded-xl border p-3 text-left transition-smooth ${filterStatus === s ? "border-primary/40 bg-primary/10" : "border-border bg-card hover:border-primary/30"}`}
              data-ocid={`livestock.filter.${s.toLowerCase()}`}
            >
              <p className="text-xs text-muted-foreground">
                {t(s.toLowerCase() as Parameters<typeof t>[0])}
              </p>
              <p
                className={`text-xl font-bold ${healthBadgeVariant(s).split(" ")[1]}`}
              >
                {counts[s] ?? 0}
              </p>
            </button>
          ))}
        </div>

        {/* search + status filter */}
        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              className="pl-9"
              placeholder={t("search")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              data-ocid="livestock.search_input"
            />
          </div>
          <Select
            value={filterStatus}
            onValueChange={(v) => setFilterStatus(v as HealthStatus | "all")}
          >
            <SelectTrigger
              className="w-40"
              data-ocid="livestock.status_filter.select"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              {Object.values(HealthStatus).map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* list */}
        {isLoading ? (
          <div className="space-y-3" data-ocid="livestock.loading_state">
            {(["a", "b", "c", "d", "e"] as const).map((k) => (
              <Skeleton key={k} className="h-20 w-full rounded-xl" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <Card data-ocid="livestock.empty_state">
            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Beef className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground">
                No livestock found
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {search || filterStatus !== "all"
                  ? "Try adjusting your filters."
                  : "Add your first animal to get started."}
              </p>
              {!search && filterStatus === "all" && (
                <Button
                  className="mt-4"
                  onClick={() => setShowAddModal(true)}
                  data-ocid="livestock.empty_state.add_button"
                >
                  <Plus className="mr-2 h-4 w-4" /> {t("addLivestock")}
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-2">
            {filtered.map((animal, idx) => (
              <button
                type="button"
                key={String(animal.id)}
                onClick={() =>
                  setSelectedId(selectedId === animal.id ? null : animal.id)
                }
                className={`w-full rounded-xl border bg-card p-4 text-left transition-smooth hover:border-primary/40 hover:shadow-sm ${selectedId === animal.id ? "border-primary/50 ring-1 ring-primary/20" : "border-border"}`}
                data-ocid={`livestock.item.${idx + 1}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Beef className="h-4 w-4 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-foreground truncate">
                        {animal.animalType}
                        {animal.breed && (
                          <span className="font-normal text-muted-foreground">
                            {" "}
                            · {animal.breed}
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {animal.age} mo · {animal.weight} kg
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${healthBadgeVariant(animal.healthStatus)}`}
                    >
                      {animal.healthStatus}
                    </span>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-7 w-7"
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditTarget(animal);
                      }}
                      data-ocid={`livestock.edit_button.${idx + 1}`}
                    >
                      <Edit className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-7 w-7 text-destructive hover:bg-destructive/10 hover:text-destructive"
                      onClick={(e) => {
                        e.stopPropagation();
                        setDeleteTarget(animal.id);
                      }}
                      data-ocid={`livestock.delete_button.${idx + 1}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                    <ChevronDown
                      className={`h-4 w-4 text-muted-foreground transition-transform ${selectedId === animal.id ? "rotate-180" : ""}`}
                    />
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* right pane: detail */}
      {selectedId != null && selectedLivestock && (
        <div className="w-full rounded-xl border border-border bg-card overflow-hidden md:w-1/2 lg:w-2/5 flex flex-col">
          <DetailPanel
            livestock={selectedLivestock}
            healthRecords={healthRecords}
            isLoadingRecords={isLoadingRecords}
            onAddRecord={() => setShowHealthForm(true)}
            onClose={() => setSelectedId(null)}
            t={t}
          />
        </div>
      )}

      {/* add livestock modal */}
      <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
        <DialogContent className="max-w-lg" data-ocid="livestock.add.dialog">
          <DialogHeader>
            <DialogTitle className="font-display">
              {t("addLivestock")}
            </DialogTitle>
          </DialogHeader>
          <LivestockForm
            onSubmit={(data) => addMutation.mutate(data)}
            onCancel={() => setShowAddModal(false)}
            isSaving={addMutation.isPending}
            t={t}
          />
        </DialogContent>
      </Dialog>

      {/* edit livestock modal */}
      <Dialog
        open={editTarget != null}
        onOpenChange={(o) => {
          if (!o) setEditTarget(null);
        }}
      >
        <DialogContent className="max-w-lg" data-ocid="livestock.edit.dialog">
          <DialogHeader>
            <DialogTitle className="font-display">
              {t("edit")} {editTarget?.animalType}
            </DialogTitle>
          </DialogHeader>
          {editTarget && (
            <LivestockForm
              initial={editTarget}
              onSubmit={(data) =>
                updateMutation.mutate({ id: editTarget.id, input: data })
              }
              onCancel={() => setEditTarget(null)}
              isSaving={updateMutation.isPending}
              t={t}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* add health record modal */}
      <Dialog
        open={showHealthForm}
        onOpenChange={(o) => {
          if (!o) setShowHealthForm(false);
        }}
      >
        <DialogContent
          className="max-w-lg"
          data-ocid="livestock.health_record.dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display">
              {t("addHealthRecord")}
            </DialogTitle>
          </DialogHeader>
          {selectedId != null && (
            <HealthRecordForm
              livestockId={selectedId}
              onSubmit={(data) => addHealthMutation.mutate(data)}
              onCancel={() => setShowHealthForm(false)}
              isSaving={addHealthMutation.isPending}
              t={t}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* delete confirmation */}
      <AlertDialog
        open={deleteTarget != null}
        onOpenChange={(o) => {
          if (!o) setDeleteTarget(null);
        }}
      >
        <AlertDialogContent data-ocid="livestock.delete.dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>{t("confirmDelete")}</AlertDialogTitle>
            <AlertDialogDescription>{t("areYouSure")}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="livestock.delete.cancel_button">
              {t("cancel")}
            </AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() =>
                deleteTarget != null && deleteMutation.mutate(deleteTarget)
              }
              data-ocid="livestock.delete.confirm_button"
            >
              {deleteMutation.isPending ? t("loading") : t("delete")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
