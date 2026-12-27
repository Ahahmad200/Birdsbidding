import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "@tanstack/react-router";
import { Leaf, Shield, Sprout, TrendingUp, Users } from "lucide-react";
import { Moon, Sun } from "lucide-react";
import { useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { useLanguage } from "../hooks/useLanguage";
import { useTheme } from "../hooks/useTheme";

const features = [
  {
    icon: <Sprout className="h-5 w-5" />,
    id: "crops",
    en: "Crop & Livestock Management",
    ha: "Gudanar da Amfanin Gona da Dabbobi",
  },
  {
    icon: <TrendingUp className="h-5 w-5" />,
    id: "finance",
    en: "Financial Analytics & Reports",
    ha: "Nazarin Kuɗaɗe da Rahotanni",
  },
  {
    icon: <Shield className="h-5 w-5" />,
    id: "access",
    en: "Role-Based Access Control",
    ha: "Damar Shiga Bisa Matsayi",
  },
  {
    icon: <Users className="h-5 w-5" />,
    id: "team",
    en: "Team & Task Management",
    ha: "Gudanar da Ƙungiya da Ayyuka",
  },
];

export default function LoginPage() {
  const { isAuthenticated, isRegistered, login, loginStatus } = useAuth();
  const { t, language } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated && isRegistered) {
      navigate({ to: "/dashboard" });
    } else if (isAuthenticated && !isRegistered) {
      navigate({ to: "/register" });
    }
  }, [isAuthenticated, isRegistered, navigate]);

  const isLoading = loginStatus === "logging-in";

  return (
    <div className="min-h-screen flex bg-background" data-ocid="login.page">
      {/* Left — branding panel */}
      <div
        className="hidden lg:flex lg:w-1/2 flex-col justify-between bg-primary px-12 py-10"
        aria-hidden="true"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-foreground/20">
            <Leaf className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="font-display text-2xl font-bold text-primary-foreground">
            FarmWise
          </span>
        </div>

        <div className="space-y-6">
          <div>
            <h1 className="font-display text-4xl font-bold text-primary-foreground leading-tight">
              {language === "ha" ? "Ƙarfafa Gona Ku" : "Empower Your Farm"}
            </h1>
            <p className="mt-3 text-primary-foreground/70 text-lg leading-relaxed">
              {language === "ha"
                ? "Tsarin sarrafa gona mai cikakken aiki, daga shuka zuwa girbi."
                : "A complete farm management system from planting to harvest."}
            </p>
          </div>

          <ul className="space-y-4">
            {features.map((f) => (
              <li key={f.id} className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-foreground/15 text-primary-foreground">
                  {f.icon}
                </span>
                <span className="text-primary-foreground/85 font-medium">
                  {language === "ha" ? f.ha : f.en}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-primary-foreground/40 text-sm">
          © {new Date().getFullYear()} FarmWise. Built with caffeine.ai
        </p>
      </div>

      {/* Right — login form */}
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 relative">
        {/* Theme toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          className="absolute top-4 right-4 text-muted-foreground"
          aria-label={t("darkMode")}
          data-ocid="login.theme_toggle"
        >
          {theme === "dark" ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </Button>

        <div className="w-full max-w-sm space-y-8">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 lg:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary">
              <Leaf className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-display text-xl font-bold text-foreground">
              FarmWise
            </span>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-3xl font-bold text-foreground">
              {t("welcome")}
            </h2>
            <p className="text-muted-foreground text-sm">{t("tagline")}</p>
          </div>

          <Card className="border-border shadow-xs" data-ocid="login.card">
            <CardContent className="pt-6 pb-6 space-y-4">
              <p className="text-sm text-center text-muted-foreground">
                {language === "ha"
                  ? "Shiga cikin FarmWise ta amfani da Shaida ta Intanet."
                  : "Sign in to FarmWise using Internet Identity for secure, passwordless access."}
              </p>

              <Button
                className="w-full"
                size="lg"
                onClick={login}
                disabled={isLoading}
                data-ocid="login.submit_button"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    {t("loading")}
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Shield className="h-4 w-4" />
                    {t("continueWithII")}
                  </span>
                )}
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                {t("dontHaveAccount")}{" "}
                <span className="text-primary">
                  {language === "ha"
                    ? "Za a yi rajista ta atomatik."
                    : "You'll be prompted to register."}
                </span>
              </p>
            </CardContent>
          </Card>

          <p className="text-center text-xs text-muted-foreground">
            {language === "ha"
              ? "Ingantaccen tsarin shiga ta amfani da hanyar sadarwa ta intanet."
              : "Secure authentication powered by the Internet Computer blockchain."}
          </p>
        </div>
      </div>
    </div>
  );
}
