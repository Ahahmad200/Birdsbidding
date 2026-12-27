import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import {
  Calendar,
  ChevronDown,
  Eye,
  Filter,
  Leaf,
  Pencil,
  Plus,
  Search,
  Sprout,
  Trash2,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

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
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";

import { GrowthStage } from "../backend";
import { useLanguage } from "../hooks/useLanguage";
import { useActor } from "../lib/backend";
import type { AddCropInput, CropView, UpdateCropInput } from "../types";

// ─── Helpers ──────────────────────────────────────────────────────────────────

const GROWTH_STAGES = Object.values(GrowthStage);

const STAGE_CONFIG: Record<
  GrowthStage,
  { label: string; className: string; dot: string }
> = {
  [GrowthStage.Seedling]: {
    label: "Seedling",
    className:
      "bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-300 dark:border-yellow-800",
    dot: "bg-yellow-500",
  },
  [GrowthStage.Vegetative]: {
    label: "Vegetative",
    className:
      "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800",
    dot: "bg-emerald-500",
  },
  [GrowthStage.Flowering]: {
    label: "Flowering",
    className:
      "bg-pink-100 text-pink-800 border-pink-200 dark:bg-pink-900/30 dark:text-pink-300 dark:border-pink-800",
    dot: "bg-pink-500",
  },
  [GrowthStage.Fruiting]: {
    label: "Fruiting",
    className:
      "bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/30 dark:text-orange-300 dark:border-orange-800",
    dot: "bg-orange-500",
  },
  [GrowthStage.Mature]: {
    label: "Mature",
    className:
      "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800",
    dot: "bg-green-600",
  },
  [GrowthStage.Harvested]: {
    label: "Harvested",
    className: "bg-muted text-muted-foreground border-border",
    dot: "bg-muted-foreground",
  },
};

function tsToDateStr(ts: bigint): string {
  return format(new Date(Number(ts) / 1_000_000), "yyyy-MM-dd");
}
function dateStrToTs(s: string): bigint {
  return BigInt(new Date(s).getTime()) * 1_000_000n;
}
function displayDate(ts: bigint): string {
  return format(new Date(Number(ts) / 1_000_000), "MMM d, yyyy");
}

// ─── Stage Badge ──────────────────────────────────────────────────────────────

function StageBadge({ stage }: { stage: GrowthStage }) {
  const cfg = STAGE_CONFIG[stage];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${cfg.className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
      {cfg.label}
    </span>
  );
}

// ─── Form defaults ────────────────────────────────────────────────────────────

interface CropFormData {
  name: string;
  cropType: string;
  plantDate: string;
  expectedHarvestDate: string;
  quantityPlanted: string;
  growthStage: GrowthStage;
  actualHarvestDate: string;
  yieldAmount: string;
  notes: string;
}

const defaultForm = (): CropFormData => ({
  name: "",
  cropType: "",
  plantDate: format(new Date(), "yyyy-MM-dd"),
  expectedHarvestDate: "",
  quantityPlanted: "",
  growthStage: GrowthStage.Seedling,
  actualHarvestDate: "",
  yieldAmount: "",
  notes: "",
});

function formFromCrop(crop: CropView): CropFormData {
  return {
    name: crop.name,
    cropType: crop.cropType,
    plantDate: tsToDateStr(crop.plantDate),
    expectedHarvestDate: tsToDateStr(crop.expectedHarvestDate),
    quantityPlanted: String(crop.quantityPlanted),
    growthStage: crop.growthStage,
    actualHarvestDate: crop.actualHarvestDate
      ? tsToDateStr(crop.actualHarvestDate)
      : "",
    yieldAmount: crop.yieldAmount !== undefined ? String(crop.yieldAmount) : "",
    notes: crop.notes,
  };
}

// ─── Crop Form Modal ──────────────────────────────────────────────────────────

interface CropFormModalProps {
  open: boolean;
  crop: CropView | null;
  onClose: () => void;
  onSave: (
    data: AddCropInput | (UpdateCropInput & { id: bigint }),
  ) => Promise<void>;
  isSaving: boolean;
}

function CropFormModal({
  open,
  crop,
  onClose,
  onSave,
  isSaving,
}: CropFormModalProps) {
  const { t } = useLanguage();
  const [form, setForm] = useState<CropFormData>(() =>
    crop ? formFromCrop(crop) : defaultForm(),
  );

  // Reset when crop changes
  useState(() => {
    setForm(crop ? formFromCrop(crop) : defaultForm());
  });

  const set = (field: keyof CropFormData, val: string) =>
    setForm((f) => ({ ...f, [field]: val }));

  const isHarvested = form.growthStage === GrowthStage.Harvested;
  const isEdit = !!crop;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (
      !form.name.trim() ||
      !form.cropType.trim() ||
      !form.plantDate ||
      !form.expectedHarvestDate ||
      !form.quantityPlanted
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }
    const base: UpdateCropInput = {
      name: form.name.trim(),
      cropType: form.cropType.trim(),
      plantDate: dateStrToTs(form.plantDate),
      expectedHarvestDate: dateStrToTs(form.expectedHarvestDate),
      quantityPlanted: Number(form.quantityPlanted),
      growthStage: form.growthStage,
      notes: form.notes.trim(),
      actualHarvestDate: form.actualHarvestDate
        ? dateStrToTs(form.actualHarvestDate)
        : undefined,
      yieldAmount: form.yieldAmount ? Number(form.yieldAmount) : undefined,
    };
    if (isEdit && crop) {
      await onSave({ ...base, id: crop.id });
    } else {
      const addInput: AddCropInput = {
        name: base.name,
        cropType: base.cropType,
        plantDate: base.plantDate,
        expectedHarvestDate: base.expectedHarvestDate,
        quantityPlanted: base.quantityPlanted,
        growthStage: base.growthStage,
        notes: base.notes,
      };
      await onSave(addInput);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="max-w-lg max-h-[90vh] overflow-y-auto"
        data-ocid="crops.dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-xl">
            {isEdit ? t("edit") : t("addCrop")}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          {/* Name & Type */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="crop-name">{t("name")} *</Label>
              <Input
                id="crop-name"
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
                placeholder="e.g. Maize Field A"
                data-ocid="crops.name.input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="crop-type">{t("cropType")} *</Label>
              <Input
                id="crop-type"
                value={form.cropType}
                onChange={(e) => set("cropType", e.target.value)}
                placeholder="e.g. Maize, Tomato"
                data-ocid="crops.type.input"
              />
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="crop-plant-date">{t("plantDate")} *</Label>
              <Input
                id="crop-plant-date"
                type="date"
                value={form.plantDate}
                onChange={(e) => set("plantDate", e.target.value)}
                data-ocid="crops.plant_date.input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="crop-harvest-date">{t("harvestDate")} *</Label>
              <Input
                id="crop-harvest-date"
                type="date"
                value={form.expectedHarvestDate}
                onChange={(e) => set("expectedHarvestDate", e.target.value)}
                data-ocid="crops.harvest_date.input"
              />
            </div>
          </div>

          {/* Quantity & Stage */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="crop-quantity">{t("quantity")} *</Label>
              <Input
                id="crop-quantity"
                type="number"
                min="0"
                step="0.01"
                value={form.quantityPlanted}
                onChange={(e) => set("quantityPlanted", e.target.value)}
                placeholder="kg / units"
                data-ocid="crops.quantity.input"
              />
            </div>
            <div className="space-y-1.5">
              <Label>{t("growthStage")}</Label>
              <Select
                value={form.growthStage}
                onValueChange={(v) => set("growthStage", v as GrowthStage)}
              >
                <SelectTrigger data-ocid="crops.growth_stage.select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {GROWTH_STAGES.map((s) => (
                    <SelectItem key={s} value={s}>
                      {STAGE_CONFIG[s].label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Harvest fields — shown when harvested */}
          {isHarvested && (
            <div className="grid grid-cols-2 gap-3 rounded-lg border border-border bg-muted/30 p-3">
              <div className="space-y-1.5">
                <Label htmlFor="crop-actual-harvest">Actual Harvest Date</Label>
                <Input
                  id="crop-actual-harvest"
                  type="date"
                  value={form.actualHarvestDate}
                  onChange={(e) => set("actualHarvestDate", e.target.value)}
                  data-ocid="crops.actual_harvest_date.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="crop-yield">{t("yieldAmount")}</Label>
                <Input
                  id="crop-yield"
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.yieldAmount}
                  onChange={(e) => set("yieldAmount", e.target.value)}
                  placeholder="kg"
                  data-ocid="crops.yield_amount.input"
                />
              </div>
            </div>
          )}

          {/* Notes */}
          <div className="space-y-1.5">
            <Label htmlFor="crop-notes">{t("notes")}</Label>
            <Textarea
              id="crop-notes"
              value={form.notes}
              onChange={(e) => set("notes", e.target.value)}
              placeholder="Planting notes, observations..."
              rows={3}
              data-ocid="crops.notes.textarea"
            />
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              data-ocid="crops.cancel_button"
            >
              {t("cancel")}
            </Button>
            <Button
              type="submit"
              disabled={isSaving}
              data-ocid="crops.submit_button"
            >
              {isSaving ? "Saving..." : t("save")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Detail Sheet ─────────────────────────────────────────────────────────────

function CropDetailModal({
  crop,
  onClose,
}: { crop: CropView; onClose: () => void }) {
  const { t } = useLanguage();
  return (
    <Dialog open onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-md" data-ocid="crops.detail.dialog">
        <DialogHeader>
          <DialogTitle className="font-display text-xl flex items-center gap-2">
            <Leaf className="h-5 w-5 text-primary" />
            {crop.name}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 pt-1">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              {t("growthStage")}
            </span>
            <StageBadge stage={crop.growthStage} />
          </div>
          <Separator />
          <div className="grid grid-cols-2 gap-y-3 text-sm">
            <span className="text-muted-foreground">{t("cropType")}</span>
            <span className="font-medium text-right">{crop.cropType}</span>

            <span className="text-muted-foreground">{t("plantDate")}</span>
            <span className="font-medium text-right">
              {displayDate(crop.plantDate)}
            </span>

            <span className="text-muted-foreground">{t("harvestDate")}</span>
            <span className="font-medium text-right">
              {displayDate(crop.expectedHarvestDate)}
            </span>

            <span className="text-muted-foreground">{t("quantity")}</span>
            <span className="font-medium text-right">
              {crop.quantityPlanted.toLocaleString()} units
            </span>

            {crop.actualHarvestDate && (
              <>
                <span className="text-muted-foreground">Actual Harvest</span>
                <span className="font-medium text-right">
                  {displayDate(crop.actualHarvestDate)}
                </span>
              </>
            )}
            {crop.yieldAmount !== undefined && (
              <>
                <span className="text-muted-foreground">
                  {t("yieldAmount")}
                </span>
                <span className="font-medium text-right">
                  {crop.yieldAmount.toLocaleString()} kg
                </span>
              </>
            )}
          </div>

          {crop.notes && (
            <>
              <Separator />
              <div className="space-y-1">
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {t("notes")}
                </p>
                <p className="text-sm leading-relaxed">{crop.notes}</p>
              </div>
            </>
          )}
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={onClose}
            data-ocid="crops.detail.close_button"
          >
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function CropsPage() {
  const { t } = useLanguage();
  const { actor, isFetching } = useActor();
  const qc = useQueryClient();

  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [filterStage, setFilterStage] = useState<string>("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCrop, setEditingCrop] = useState<CropView | null>(null);
  const [detailCrop, setDetailCrop] = useState<CropView | null>(null);
  const [deletingId, setDeletingId] = useState<bigint | null>(null);

  // ── Queries ────────────────────────────────────────────────────────────────

  const { data: crops = [], isLoading } = useQuery<CropView[]>({
    queryKey: ["crops"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listCrops();
    },
    enabled: !!actor && !isFetching,
  });

  // ── Mutations ──────────────────────────────────────────────────────────────

  const addMutation = useMutation({
    mutationFn: async (input: AddCropInput) => {
      if (!actor) throw new Error("Not connected");
      return actor.addCrop(input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["crops"] });
      toast.success("Crop added successfully!");
      setModalOpen(false);
      setEditingCrop(null);
    },
    onError: () => toast.error("Failed to add crop. Please try again."),
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, ...input }: UpdateCropInput & { id: bigint }) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.updateCrop(id, input);
      if (!result) throw new Error("Crop not found");
      return result;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["crops"] });
      toast.success("Crop updated successfully!");
      setModalOpen(false);
      setEditingCrop(null);
    },
    onError: () => toast.error("Failed to update crop. Please try again."),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteCrop(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["crops"] });
      toast.success("Crop deleted.");
      setDeletingId(null);
    },
    onError: () => toast.error("Failed to delete crop."),
  });

  // ── Filtered data ──────────────────────────────────────────────────────────

  const cropTypes = useMemo(() => {
    const types = new Set(crops.map((c) => c.cropType));
    return Array.from(types).sort();
  }, [crops]);

  const filtered = useMemo(() => {
    return crops.filter((c) => {
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.cropType.toLowerCase().includes(q);
      const matchType = filterType === "all" || c.cropType === filterType;
      const matchStage = filterStage === "all" || c.growthStage === filterStage;
      return matchSearch && matchType && matchStage;
    });
  }, [crops, search, filterType, filterStage]);

  // ── Stage summary ──────────────────────────────────────────────────────────

  const stageCounts = useMemo(() => {
    const counts: Partial<Record<GrowthStage, number>> = {};
    for (const c of crops) {
      counts[c.growthStage] = (counts[c.growthStage] ?? 0) + 1;
    }
    return counts;
  }, [crops]);

  // ── Handlers ───────────────────────────────────────────────────────────────

  function openAdd() {
    setEditingCrop(null);
    setModalOpen(true);
  }

  function openEdit(crop: CropView) {
    setEditingCrop(crop);
    setModalOpen(true);
  }

  async function handleSave(
    data: AddCropInput | (UpdateCropInput & { id: bigint }),
  ) {
    if ("id" in data) {
      await updateMutation.mutateAsync(
        data as UpdateCropInput & { id: bigint },
      );
    } else {
      await addMutation.mutateAsync(data as AddCropInput);
    }
  }

  const isSaving = addMutation.isPending || updateMutation.isPending;

  return (
    <div className="space-y-6" data-ocid="crops.page">
      {/* ── Header ── */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
            <Sprout className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              {t("crops")}
            </h1>
            <p className="text-sm text-muted-foreground">
              {crops.length} crop{crops.length !== 1 ? "s" : ""} tracked
            </p>
          </div>
        </div>
        <Button
          onClick={openAdd}
          data-ocid="crops.add_button"
          className="gap-2"
        >
          <Plus className="h-4 w-4" />
          {t("addCrop")}
        </Button>
      </div>

      {/* ── Stage summary cards ── */}
      {!isLoading && crops.length > 0 && (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
          {GROWTH_STAGES.map((stage) => {
            const count = stageCounts[stage] ?? 0;
            const cfg = STAGE_CONFIG[stage];
            return (
              <button
                type="button"
                key={stage}
                onClick={() =>
                  setFilterStage((prev) => (prev === stage ? "all" : stage))
                }
                data-ocid={`crops.stage_filter.${stage.toLowerCase()}`}
                className={`flex flex-col items-center rounded-xl border px-3 py-3 text-center transition-smooth hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  filterStage === stage
                    ? "border-primary bg-primary/5 shadow-sm"
                    : "border-border bg-card"
                }`}
              >
                <span className={`h-2 w-2 rounded-full ${cfg.dot} mb-1.5`} />
                <span className="text-lg font-bold text-foreground">
                  {count}
                </span>
                <span className="text-xs text-muted-foreground leading-tight">
                  {cfg.label}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* ── Filters ── */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`${t("search")} crops...`}
            className="pl-9"
            data-ocid="crops.search_input"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger
            className="w-[160px]"
            data-ocid="crops.type_filter.select"
          >
            <Filter className="mr-2 h-4 w-4 text-muted-foreground" />
            <SelectValue placeholder="Crop type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            {cropTypes.map((t) => (
              <SelectItem key={t} value={t}>
                {t}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filterStage} onValueChange={setFilterStage}>
          <SelectTrigger
            className="w-[160px]"
            data-ocid="crops.stage_filter.select"
          >
            <ChevronDown className="mr-2 h-4 w-4 text-muted-foreground" />
            <SelectValue placeholder="Growth stage" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Stages</SelectItem>
            {GROWTH_STAGES.map((s) => (
              <SelectItem key={s} value={s}>
                {STAGE_CONFIG[s].label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {(filterType !== "all" || filterStage !== "all" || search) && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setFilterType("all");
              setFilterStage("all");
              setSearch("");
            }}
            data-ocid="crops.clear_filters_button"
          >
            <X className="mr-1 h-3.5 w-3.5" />
            Clear
          </Button>
        )}
      </div>

      {/* ── Table / List ── */}
      {isLoading ? (
        <div className="space-y-3" data-ocid="crops.loading_state">
          {(["s1", "s2", "s3", "s4", "s5"] as const).map((k) => (
            <Skeleton key={k} className="h-16 w-full rounded-xl" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <Card>
          <CardContent
            className="flex flex-col items-center justify-center py-16 text-center"
            data-ocid="crops.empty_state"
          >
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Sprout className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-display text-lg font-semibold text-foreground">
              {crops.length === 0
                ? "No crops yet"
                : "No crops match your filters"}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {crops.length === 0
                ? "Add your first crop to start tracking your harvest."
                : "Try adjusting your search or filter criteria."}
            </p>
            {crops.length === 0 && (
              <Button
                onClick={openAdd}
                className="mt-4 gap-2"
                data-ocid="crops.empty_add_button"
              >
                <Plus className="h-4 w-4" />
                {t("addCrop")}
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader className="pb-0">
            <CardTitle className="text-base font-medium text-muted-foreground">
              Showing {filtered.length} of {crops.length} crop
              {crops.length !== 1 ? "s" : ""}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {/* Desktop table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                      {t("name")}
                    </th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                      {t("cropType")}
                    </th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                      {t("growthStage")}
                    </th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                      {t("plantDate")}
                    </th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                      {t("harvestDate")}
                    </th>
                    <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                      {t("quantity")}
                    </th>
                    <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                      {t("actions")}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <AnimatePresence initial={false}>
                    {filtered.map((crop, i) => (
                      <motion.tr
                        key={String(crop.id)}
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ delay: i * 0.03 }}
                        className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors"
                        data-ocid={`crops.item.${i + 1}`}
                      >
                        <td className="px-4 py-3">
                          <span className="font-medium text-foreground">
                            {crop.name}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">
                          {crop.cropType}
                        </td>
                        <td className="px-4 py-3">
                          <StageBadge stage={crop.growthStage} />
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">
                          {displayDate(crop.plantDate)}
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">
                          {displayDate(crop.expectedHarvestDate)}
                        </td>
                        <td className="px-4 py-3 text-right font-mono text-muted-foreground">
                          {crop.quantityPlanted.toLocaleString()}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-end gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => setDetailCrop(crop)}
                              aria-label="View details"
                              data-ocid={`crops.view_button.${i + 1}`}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => openEdit(crop)}
                              aria-label="Edit crop"
                              data-ocid={`crops.edit_button.${i + 1}`}
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => setDeletingId(crop.id)}
                              aria-label="Delete crop"
                              className="text-destructive hover:text-destructive hover:bg-destructive/10"
                              data-ocid={`crops.delete_button.${i + 1}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="md:hidden divide-y divide-border">
              {filtered.map((crop, i) => (
                <div
                  key={String(crop.id)}
                  className="p-4 space-y-2"
                  data-ocid={`crops.item.${i + 1}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-medium text-foreground truncate">
                        {crop.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {crop.cropType}
                      </p>
                    </div>
                    <StageBadge stage={crop.growthStage} />
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {displayDate(crop.plantDate)}
                    </span>
                    <span>{crop.quantityPlanted.toLocaleString()} units</span>
                  </div>
                  <div className="flex gap-2 pt-1">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 h-8 text-xs"
                      onClick={() => setDetailCrop(crop)}
                      data-ocid={`crops.view_button.${i + 1}`}
                    >
                      <Eye className="mr-1 h-3 w-3" />
                      View
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 h-8 text-xs"
                      onClick={() => openEdit(crop)}
                      data-ocid={`crops.edit_button.${i + 1}`}
                    >
                      <Pencil className="mr-1 h-3 w-3" />
                      {t("edit")}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 text-xs text-destructive hover:bg-destructive/10"
                      onClick={() => setDeletingId(crop.id)}
                      data-ocid={`crops.delete_button.${i + 1}`}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* ── Add/Edit Modal ── */}
      {modalOpen && (
        <CropFormModal
          open={modalOpen}
          crop={editingCrop}
          onClose={() => {
            setModalOpen(false);
            setEditingCrop(null);
          }}
          onSave={handleSave}
          isSaving={isSaving}
        />
      )}

      {/* ── Detail Modal ── */}
      {detailCrop && (
        <CropDetailModal
          crop={detailCrop}
          onClose={() => setDetailCrop(null)}
        />
      )}

      {/* ── Delete Confirm ── */}
      <AlertDialog
        open={deletingId !== null}
        onOpenChange={(v) => !v && setDeletingId(null)}
      >
        <AlertDialogContent data-ocid="crops.delete.dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>{t("confirmDelete")}</AlertDialogTitle>
            <AlertDialogDescription>{t("areYouSure")}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={() => setDeletingId(null)}
              data-ocid="crops.delete.cancel_button"
            >
              {t("cancel")}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() =>
                deletingId !== null && deleteMutation.mutate(deletingId)
              }
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="crops.delete.confirm_button"
            >
              {deleteMutation.isPending ? "Deleting..." : t("delete")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
