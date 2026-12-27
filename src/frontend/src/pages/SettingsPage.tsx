import { Button } from "@/components/ui/button";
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
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  AlertCircle,
  Check,
  ChevronDown,
  Globe,
  Loader2,
  Moon,
  Palette,
  Settings,
  Shield,
  Sun,
  User,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Role } from "../backend";
import { useAuth } from "../hooks/useAuth";
import { useLanguage } from "../hooks/useLanguage";
import { useTheme } from "../hooks/useTheme";
import { useActor } from "../lib/backend";
import type { UserId, UserProfileView } from "../types";

// ── Section wrapper ──────────────────────────────────────────────────────────

function SettingsSection({
  icon,
  title,
  description,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <div className="flex items-start gap-4 bg-muted/30 px-6 py-5 border-b border-border">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
          {icon}
        </div>
        <div>
          <h2 className="font-display font-semibold text-foreground">
            {title}
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">{description}</p>
        </div>
      </div>
      <div className="px-6 py-5">{children}</div>
    </div>
  );
}

// ── Role badge ───────────────────────────────────────────────────────────────

function RoleBadge({ role }: { role: Role }) {
  const colors: Record<Role, string> = {
    [Role.Admin]: "bg-destructive/10 text-destructive border-destructive/20",
    [Role.Manager]: "bg-accent/10 text-accent-foreground border-accent/30",
    [Role.Worker]: "bg-primary/10 text-primary border-primary/20",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-0.5 text-sm font-medium ${colors[role]}`}
    >
      {role}
    </span>
  );
}

// ── Profile section ──────────────────────────────────────────────────────────

function ProfileSection() {
  const { t, language } = useLanguage();
  const { actor, isFetching: actorLoading } = useActor();
  const qc = useQueryClient();

  const profileQuery = useQuery<UserProfileView | null>({
    queryKey: ["myProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyProfile();
    },
    enabled: !!actor && !actorLoading,
    staleTime: 60_000,
  });

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [farmLocation, setFarmLocation] = useState("");

  useEffect(() => {
    if (profileQuery.data) {
      setName(profileQuery.data.name);
      setEmail(profileQuery.data.email);
      setFarmLocation(profileQuery.data.farmLocation);
    }
  }, [profileQuery.data]);

  const updateMutation = useMutation({
    mutationFn: async (input: {
      name: string;
      email: string;
      farmLocation: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateMyProfile(input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["myProfile"] });
      toast.success(
        language === "ha"
          ? "An sabunta bayanai!"
          : "Profile updated successfully!",
      );
    },
    onError: () => {
      toast.error(
        language === "ha"
          ? "Kuskure! Gwada sake."
          : "Failed to update profile.",
      );
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateMutation.mutate({ name, email, farmLocation });
  };

  if (profileQuery.isLoading || actorLoading) {
    return (
      <div
        className="flex items-center gap-2 py-4 text-muted-foreground"
        data-ocid="settings.profile.loading_state"
      >
        <Loader2 className="h-4 w-4 animate-spin" />
        <span className="text-sm">{t("loading")}</span>
      </div>
    );
  }

  const profile = profileQuery.data;

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
      data-ocid="settings.profile.section"
    >
      {profile && (
        <div className="flex items-center gap-3 mb-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 text-primary font-display font-bold text-lg shrink-0">
            {profile.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="font-medium text-foreground">{profile.name}</p>
            <RoleBadge role={profile.role} />
          </div>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="profile-name">{t("name")}</Label>
          <Input
            id="profile-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John Farmer"
            required
            data-ocid="settings.profile.name_input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="profile-email">{t("email")}</Label>
          <Input
            id="profile-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="john@farm.com"
            required
            data-ocid="settings.profile.email_input"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="profile-location">{t("farmLocation")}</Label>
        <Input
          id="profile-location"
          value={farmLocation}
          onChange={(e) => setFarmLocation(e.target.value)}
          placeholder="Kano, Nigeria"
          required
          data-ocid="settings.profile.location_input"
        />
      </div>

      {profile && (
        <div className="space-y-1.5">
          <Label>{t("role")}</Label>
          <div className="flex items-center gap-2 h-10">
            <RoleBadge role={profile.role} />
            <span className="text-xs text-muted-foreground">
              {language === "ha"
                ? "(Ana kula da matsayi ta admin)"
                : "(Managed by admin)"}
            </span>
          </div>
        </div>
      )}

      <div className="flex justify-end pt-1">
        <Button
          type="submit"
          disabled={updateMutation.isPending}
          data-ocid="settings.profile.save_button"
        >
          {updateMutation.isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {t("save")}…
            </>
          ) : (
            <>
              <Check className="mr-2 h-4 w-4" />
              {t("save")}
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

// ── Theme section ────────────────────────────────────────────────────────────

function ThemeSection() {
  const { language } = useLanguage();
  const { theme, setTheme } = useTheme();

  const options: {
    value: "light" | "dark";
    label: string;
    labelHa: string;
    icon: React.ReactNode;
  }[] = [
    {
      value: "light",
      label: "Light",
      labelHa: "Haske",
      icon: <Sun className="h-5 w-5" />,
    },
    {
      value: "dark",
      label: "Dark",
      labelHa: "Duhu",
      icon: <Moon className="h-5 w-5" />,
    },
  ];

  return (
    <div className="space-y-4" data-ocid="settings.theme.section">
      <div className="grid grid-cols-2 gap-3 max-w-xs">
        {options.map((opt) => {
          const active = theme === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => setTheme(opt.value)}
              data-ocid={`settings.theme.${opt.value}_toggle`}
              className={`relative flex flex-col items-center gap-2 rounded-lg border-2 px-4 py-4 transition-smooth cursor-pointer
                ${
                  active
                    ? "border-primary bg-primary/5"
                    : "border-border bg-background hover:border-primary/40 hover:bg-muted/40"
                }`}
            >
              <span
                className={active ? "text-primary" : "text-muted-foreground"}
              >
                {opt.icon}
              </span>
              <span
                className={`text-sm font-medium ${active ? "text-primary" : "text-foreground"}`}
              >
                {language === "ha" ? opt.labelHa : opt.label}
              </span>
              {active && (
                <span className="absolute right-2 top-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary">
                  <Check className="h-2.5 w-2.5 text-primary-foreground" />
                </span>
              )}
            </button>
          );
        })}
      </div>
      <p className="text-xs text-muted-foreground">
        {language === "ha"
          ? "Ana ajiye zaɓi a na'urar ku"
          : "Your preference is saved automatically to this device"}
      </p>
    </div>
  );
}

// ── Language section ─────────────────────────────────────────────────────────

function LanguageSection() {
  const { language, setLanguage } = useLanguage();

  const options: {
    value: "en" | "ha";
    label: string;
    native: string;
    flag: string;
  }[] = [
    { value: "en", label: "English", native: "English", flag: "🇬🇧" },
    { value: "ha", label: "Hausa", native: "Hausa", flag: "🇳🇬" },
  ];

  return (
    <div className="space-y-4" data-ocid="settings.language.section">
      <div className="grid grid-cols-2 gap-3 max-w-xs">
        {options.map((opt) => {
          const active = language === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => setLanguage(opt.value)}
              data-ocid={`settings.language.${opt.value}_toggle`}
              className={`relative flex flex-col items-center gap-2 rounded-lg border-2 px-4 py-4 transition-smooth cursor-pointer
                ${
                  active
                    ? "border-primary bg-primary/5"
                    : "border-border bg-background hover:border-primary/40 hover:bg-muted/40"
                }`}
            >
              <span className="text-2xl">{opt.flag}</span>
              <span
                className={`text-sm font-medium ${active ? "text-primary" : "text-foreground"}`}
              >
                {opt.native}
              </span>
              {active && (
                <span className="absolute right-2 top-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary">
                  <Check className="h-2.5 w-2.5 text-primary-foreground" />
                </span>
              )}
            </button>
          );
        })}
      </div>
      <p className="text-xs text-muted-foreground">
        {language === "ha"
          ? "Ana ajiye zaɓin harshe a na'urar ku"
          : "Language preference is saved to this device"}
      </p>
    </div>
  );
}

// ── Admin users section ──────────────────────────────────────────────────────

function AdminUsersSection() {
  const { t, language } = useLanguage();
  const { actor, isFetching: actorLoading } = useActor();
  const qc = useQueryClient();
  const [pendingRoles, setPendingRoles] = useState<Record<string, Role>>({});

  const usersQuery = useQuery<UserProfileView[]>({
    queryKey: ["users"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listUsers();
    },
    enabled: !!actor && !actorLoading,
    staleTime: 30_000,
  });

  const updateRoleMutation = useMutation({
    mutationFn: async ({
      targetId,
      newRole,
    }: { targetId: UserId; newRole: Role }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminUpdateUserRole(targetId, newRole);
    },
    onSuccess: (_, vars) => {
      qc.invalidateQueries({ queryKey: ["users"] });
      qc.invalidateQueries({ queryKey: ["myProfile"] });
      const id = vars.targetId.toString();
      setPendingRoles((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
      toast.success(
        language === "ha"
          ? "An sabunta matsayi!"
          : "Role updated successfully!",
      );
    },
    onError: () => {
      toast.error(
        language === "ha"
          ? "Kuskure wajen sabunta matsayi."
          : "Failed to update role.",
      );
    },
  });

  if (usersQuery.isLoading || actorLoading) {
    return (
      <div
        className="flex items-center gap-2 py-4 text-muted-foreground"
        data-ocid="settings.users.loading_state"
      >
        <Loader2 className="h-4 w-4 animate-spin" />
        <span className="text-sm">{t("loading")}</span>
      </div>
    );
  }

  if (usersQuery.isError) {
    return (
      <div
        className="flex items-center gap-2 py-4 text-destructive"
        data-ocid="settings.users.error_state"
      >
        <AlertCircle className="h-4 w-4" />
        <span className="text-sm">
          {language === "ha"
            ? "Kuskure wajen loda masu amfani."
            : "Failed to load users."}
        </span>
      </div>
    );
  }

  const users = usersQuery.data ?? [];

  if (users.length === 0) {
    return (
      <div
        className="rounded-lg border border-border bg-muted/30 py-8 text-center"
        data-ocid="settings.users.empty_state"
      >
        <p className="text-sm text-muted-foreground">
          {language === "ha" ? "Ba a sami masu amfani ba." : "No users found."}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3" data-ocid="settings.users.list">
      {users.map((user, idx) => {
        const id = user.id.toString();
        const selectedRole = pendingRoles[id] ?? user.role;
        const isDirty =
          pendingRoles[id] !== undefined && pendingRoles[id] !== user.role;

        return (
          <div
            key={id}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-border bg-background px-4 py-3"
            data-ocid={`settings.users.item.${idx + 1}`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-sm">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="font-medium text-foreground text-sm truncate">
                  {user.name}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {user.email}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Select
                value={selectedRole}
                onValueChange={(val) => {
                  setPendingRoles((prev) => ({ ...prev, [id]: val as Role }));
                }}
              >
                <SelectTrigger
                  className="w-32 h-8 text-sm"
                  data-ocid={`settings.users.role_select.${idx + 1}`}
                >
                  <SelectValue />
                  <ChevronDown className="h-3.5 w-3.5 opacity-50" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={Role.Admin}>{t("admin")}</SelectItem>
                  <SelectItem value={Role.Manager}>{t("manager")}</SelectItem>
                  <SelectItem value={Role.Worker}>{t("worker")}</SelectItem>
                </SelectContent>
              </Select>

              <Button
                size="sm"
                variant={isDirty ? "default" : "outline"}
                disabled={!isDirty || updateRoleMutation.isPending}
                onClick={() =>
                  updateRoleMutation.mutate({
                    targetId: user.id,
                    newRole: selectedRole,
                  })
                }
                data-ocid={`settings.users.update_button.${idx + 1}`}
              >
                {updateRoleMutation.isPending ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Check className="h-3.5 w-3.5" />
                )}
                <span className="ml-1.5">{t("save")}</span>
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── Main page ────────────────────────────────────────────────────────────────

export default function SettingsPage() {
  const { t, language } = useLanguage();
  const { role } = useAuth();
  const isAdmin = role === Role.Admin;

  return (
    <div className="space-y-6" data-ocid="settings.page">
      {/* Page header */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
          <Settings className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            {t("settings")}
          </h1>
          <p className="text-sm text-muted-foreground">
            {language === "ha"
              ? "Saita bayanan ku da son rai"
              : "Manage your preferences and account"}
          </p>
        </div>
      </div>

      <Separator />

      {/* Profile */}
      <SettingsSection
        icon={<User className="h-4 w-4 text-primary" />}
        title={t("myProfile")}
        description={
          language === "ha"
            ? "Sabunta sunan ku, imel, da wurin gonarka"
            : "Update your name, email, and farm location"
        }
      >
        <ProfileSection />
      </SettingsSection>

      {/* Theme */}
      <SettingsSection
        icon={<Palette className="h-4 w-4 text-primary" />}
        title={t("darkMode")}
        description={
          language === "ha"
            ? "Zaɓi yanayin haske ko duhu"
            : "Choose between light and dark appearance"
        }
      >
        <ThemeSection />
      </SettingsSection>

      {/* Language */}
      <SettingsSection
        icon={<Globe className="h-4 w-4 text-primary" />}
        title={t("language")}
        description={
          language === "ha"
            ? "Canza harshen shafin"
            : "Switch the application language"
        }
      >
        <LanguageSection />
      </SettingsSection>

      {/* Admin: user management */}
      {isAdmin && (
        <SettingsSection
          icon={<Shield className="h-4 w-4 text-primary" />}
          title={t("manageUsers")}
          description={
            language === "ha"
              ? "Kalli duk masu amfani kuma sabunta matsayinsu"
              : "View all registered users and update their roles"
          }
        >
          <AdminUsersSection />
        </SettingsSection>
      )}
    </div>
  );
}
