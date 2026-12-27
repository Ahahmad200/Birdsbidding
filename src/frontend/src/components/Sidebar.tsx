import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  BarChart3,
  Beef,
  CheckSquare,
  DollarSign,
  LayoutDashboard,
  LogOut,
  Package,
  Settings,
  Sprout,
  X,
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useLanguage } from "../hooks/useLanguage";
import { Role } from "../types";

interface NavItem {
  to: string;
  icon: React.ReactNode;
  labelKey: Parameters<ReturnType<typeof useLanguage>["t"]>[0];
  roles?: Role[];
}

const navItems: NavItem[] = [
  {
    to: "/dashboard",
    icon: <LayoutDashboard className="h-5 w-5" />,
    labelKey: "dashboard",
  },
  { to: "/crops", icon: <Sprout className="h-5 w-5" />, labelKey: "crops" },
  {
    to: "/livestock",
    icon: <Beef className="h-5 w-5" />,
    labelKey: "livestock",
  },
  {
    to: "/inventory",
    icon: <Package className="h-5 w-5" />,
    labelKey: "inventory",
  },
  {
    to: "/tasks",
    icon: <CheckSquare className="h-5 w-5" />,
    labelKey: "tasks",
  },
  {
    to: "/finances",
    icon: <DollarSign className="h-5 w-5" />,
    labelKey: "finances",
  },
  {
    to: "/reports",
    icon: <BarChart3 className="h-5 w-5" />,
    labelKey: "reports",
  },
  {
    to: "/settings",
    icon: <Settings className="h-5 w-5" />,
    labelKey: "settings",
  },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const { t } = useLanguage();
  const { profile, role, logout } = useAuth();
  const router = useRouterState();
  const currentPath = router.location.pathname;

  const initials = profile?.name
    ? profile.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "FW";

  const roleColor: Record<Role, string> = {
    [Role.Admin]: "bg-destructive/10 text-destructive border-destructive/20",
    [Role.Manager]: "bg-accent/10 text-accent-foreground border-accent/20",
    [Role.Worker]: "bg-primary/10 text-primary border-primary/20",
  };

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-foreground/30 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          onKeyUp={(e) => e.key === "Escape" && onClose()}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-primary transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 lg:z-auto",
          open ? "translate-x-0" : "-translate-x-full",
        )}
        data-ocid="sidebar"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-5">
          <Link
            to="/dashboard"
            className="flex items-center gap-2.5"
            data-ocid="sidebar.logo_link"
          >
            <svg
              viewBox="0 0 32 32"
              fill="none"
              className="h-8 w-8"
              aria-hidden="true"
            >
              <circle cx="16" cy="16" r="16" fill="rgba(255,255,255,0.15)" />
              <path
                d="M16 6C12 6 9 9.5 9 13c0 2.5 1.2 4.2 2.5 5.5L16 24l4.5-5.5C21.8 17.2 23 15.5 23 13c0-3.5-3-7-7-7z"
                fill="rgba(255,255,255,0.9)"
              />
              <circle cx="16" cy="13" r="2.5" fill="oklch(var(--primary))" />
            </svg>
            <span className="font-display text-xl font-bold text-primary-foreground">
              FarmWise
            </span>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-primary-foreground hover:bg-primary-foreground/10"
            onClick={onClose}
            aria-label="Close sidebar"
            data-ocid="sidebar.close_button"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <Separator className="bg-primary-foreground/20 mx-4" />

        {/* Navigation */}
        <nav
          className="flex-1 overflow-y-auto px-3 py-4 space-y-1"
          aria-label="Main navigation"
        >
          {navItems.map((item) => {
            const isActive =
              currentPath === item.to || currentPath.startsWith(`${item.to}/`);
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={onClose}
                data-ocid={`sidebar.nav_${item.to.replace("/", "")}_link`}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-smooth",
                  isActive
                    ? "bg-primary-foreground/20 text-primary-foreground"
                    : "text-primary-foreground/70 hover:bg-primary-foreground/10 hover:text-primary-foreground",
                )}
              >
                {item.icon}
                <span>{t(item.labelKey)}</span>
              </Link>
            );
          })}
        </nav>

        <Separator className="bg-primary-foreground/20 mx-4" />

        {/* User profile */}
        <div className="px-4 py-4 space-y-3">
          {profile && (
            <div className="flex items-center gap-3">
              <Avatar className="h-9 w-9 border-2 border-primary-foreground/30">
                <AvatarFallback className="bg-primary-foreground/20 text-primary-foreground font-semibold text-sm">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-primary-foreground truncate">
                  {profile.name}
                </p>
                <p className="text-xs text-primary-foreground/60 truncate">
                  {profile.farmLocation}
                </p>
              </div>
            </div>
          )}

          {role && (
            <Badge
              variant="outline"
              className={cn(
                "text-xs border",
                roleColor[role] ||
                  "border-primary-foreground/30 text-primary-foreground/70",
              )}
            >
              {t(role.toLowerCase() as Parameters<typeof t>[0])}
            </Badge>
          )}

          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start gap-2 text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-primary-foreground px-0"
            onClick={logout}
            data-ocid="sidebar.logout_button"
          >
            <LogOut className="h-4 w-4" />
            {t("logout")}
          </Button>
        </div>
      </aside>
    </>
  );
}
