import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useNavigate } from "@tanstack/react-router";
import { Briefcase, Leaf, Mail, MapPin, User } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useAuth } from "../hooks/useAuth";
import { useLanguage } from "../hooks/useLanguage";
import { Role } from "../types";

export default function RegisterPage() {
  const { isAuthenticated, isRegistered, registerMutation } = useAuth();
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    farmLocation: "",
    role: Role.Worker as Role,
  });

  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: "/login" });
    } else if (isRegistered) {
      navigate({ to: "/dashboard" });
    }
  }, [isAuthenticated, isRegistered, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.farmLocation.trim()) {
      toast.error(
        language === "ha"
          ? "Da fatan a cika duk filayen da ake bukata."
          : "Please fill in all required fields.",
      );
      return;
    }
    try {
      await registerMutation.mutateAsync(form);
      toast.success(t("registrationSuccess"));
      navigate({ to: "/dashboard" });
    } catch (_err) {
      toast.error(
        language === "ha"
          ? "Rajista ta kasa. Da fatan a sake gwadawa."
          : "Registration failed. Please try again.",
      );
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-background px-4 py-12"
      data-ocid="register.page"
    >
      <div className="w-full max-w-md space-y-6">
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary">
            <Leaf className="h-6 w-6 text-primary-foreground" />
          </div>
          <h1 className="font-display text-3xl font-bold text-foreground">
            {t("createAccount")}
          </h1>
          <p className="text-sm text-muted-foreground">
            {language === "ha"
              ? "Kammala bayanin ku don fara amfani da FarmWise."
              : "Complete your profile to start using FarmWise."}
          </p>
        </div>

        <Card className="border-border shadow-xs" data-ocid="register.card">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-display">
              {t("profileSettings")}
            </CardTitle>
            <CardDescription className="text-sm">
              {language === "ha"
                ? "Ana bukata duk filayen da aka yi alama."
                : "All marked fields are required."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={handleSubmit}
              className="space-y-4"
              data-ocid="register.form"
            >
              <div className="space-y-1.5">
                <Label htmlFor="reg-name" className="flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5 text-muted-foreground" />
                  {t("name")} *
                </Label>
                <Input
                  id="reg-name"
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  placeholder={
                    language === "ha" ? "Suna naku" : "Your full name"
                  }
                  required
                  data-ocid="register.name_input"
                />
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="reg-email"
                  className="flex items-center gap-1.5"
                >
                  <Mail className="h-3.5 w-3.5 text-muted-foreground" />
                  {t("email")} *
                </Label>
                <Input
                  id="reg-email"
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, email: e.target.value }))
                  }
                  placeholder="you@farm.com"
                  required
                  data-ocid="register.email_input"
                />
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="reg-location"
                  className="flex items-center gap-1.5"
                >
                  <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                  {t("farmLocation")} *
                </Label>
                <Input
                  id="reg-location"
                  value={form.farmLocation}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, farmLocation: e.target.value }))
                  }
                  placeholder={
                    language === "ha"
                      ? "Misali: Kaduna, Najeriya"
                      : "e.g. Kaduna, Nigeria"
                  }
                  required
                  data-ocid="register.location_input"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="reg-role" className="flex items-center gap-1.5">
                  <Briefcase className="h-3.5 w-3.5 text-muted-foreground" />
                  {t("role")}
                </Label>
                <Select
                  value={form.role}
                  onValueChange={(v) =>
                    setForm((f) => ({ ...f, role: v as Role }))
                  }
                >
                  <SelectTrigger id="reg-role" data-ocid="register.role_select">
                    <SelectValue placeholder={t("selectRole")} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={Role.Admin}>{t("admin")}</SelectItem>
                    <SelectItem value={Role.Manager}>{t("manager")}</SelectItem>
                    <SelectItem value={Role.Worker}>{t("worker")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {registerMutation.isError && (
                <p
                  className="text-sm text-destructive"
                  data-ocid="register.error_state"
                >
                  {language === "ha"
                    ? "Akwai kuskure. Da fatan a sake gwadawa."
                    : "An error occurred. Please try again."}
                </p>
              )}

              <Button
                type="submit"
                className="w-full"
                size="lg"
                disabled={registerMutation.isPending}
                data-ocid="register.submit_button"
              >
                {registerMutation.isPending ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    {t("loading")}
                  </span>
                ) : (
                  t("createAccount")
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
