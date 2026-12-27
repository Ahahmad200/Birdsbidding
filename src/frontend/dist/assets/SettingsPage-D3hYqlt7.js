import { c as createLucideIcon, u as useLanguage, a as useAuth, R as Role, j as jsxRuntimeExports, ai as Settings, A as Separator, U as User, aj as Globe, ak as Shield, k as useActor, l as useQueryClient, m as useQuery, r as reactExports, n as useMutation, z as ue, y as Label, I as Input, o as Button, al as Check, am as useTheme, q as Select, s as SelectTrigger, t as SelectValue, x as ChevronDown, v as SelectContent, w as SelectItem, an as Sun, ao as Moon } from "./index-DdNgYHzs.js";
import { L as LoaderCircle } from "./loader-circle-D7iD1s3P.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",
      key: "e79jfc"
    }
  ],
  ["circle", { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor", key: "1okk4w" }],
  ["circle", { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor", key: "f64h9f" }],
  ["circle", { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor", key: "qy21gx" }],
  ["circle", { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor", key: "fotxhn" }]
];
const Palette = createLucideIcon("palette", __iconNode);
function SettingsSection({
  icon,
  title,
  description,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4 bg-muted/30 px-6 py-5 border-b border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10", children: icon }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground", children: title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: description })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 py-5", children })
  ] });
}
function RoleBadge({ role }) {
  const colors = {
    [Role.Admin]: "bg-destructive/10 text-destructive border-destructive/20",
    [Role.Manager]: "bg-accent/10 text-accent-foreground border-accent/30",
    [Role.Worker]: "bg-primary/10 text-primary border-primary/20"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `inline-flex items-center rounded-full border px-3 py-0.5 text-sm font-medium ${colors[role]}`,
      children: role
    }
  );
}
function ProfileSection() {
  const { t, language } = useLanguage();
  const { actor, isFetching: actorLoading } = useActor();
  const qc = useQueryClient();
  const profileQuery = useQuery({
    queryKey: ["myProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyProfile();
    },
    enabled: !!actor && !actorLoading,
    staleTime: 6e4
  });
  const [name, setName] = reactExports.useState("");
  const [email, setEmail] = reactExports.useState("");
  const [farmLocation, setFarmLocation] = reactExports.useState("");
  reactExports.useEffect(() => {
    if (profileQuery.data) {
      setName(profileQuery.data.name);
      setEmail(profileQuery.data.email);
      setFarmLocation(profileQuery.data.farmLocation);
    }
  }, [profileQuery.data]);
  const updateMutation = useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateMyProfile(input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["myProfile"] });
      ue.success(
        language === "ha" ? "An sabunta bayanai!" : "Profile updated successfully!"
      );
    },
    onError: () => {
      ue.error(
        language === "ha" ? "Kuskure! Gwada sake." : "Failed to update profile."
      );
    }
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    updateMutation.mutate({ name, email, farmLocation });
  };
  if (profileQuery.isLoading || actorLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-2 py-4 text-muted-foreground",
        "data-ocid": "settings.profile.loading_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", children: t("loading") })
        ]
      }
    );
  }
  const profile = profileQuery.data;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "form",
    {
      onSubmit: handleSubmit,
      className: "space-y-5",
      "data-ocid": "settings.profile.section",
      children: [
        profile && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 text-primary font-display font-bold text-lg shrink-0", children: profile.name.charAt(0).toUpperCase() }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: profile.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(RoleBadge, { role: profile.role })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "profile-name", children: t("name") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "profile-name",
                value: name,
                onChange: (e) => setName(e.target.value),
                placeholder: "John Farmer",
                required: true,
                "data-ocid": "settings.profile.name_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "profile-email", children: t("email") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "profile-email",
                type: "email",
                value: email,
                onChange: (e) => setEmail(e.target.value),
                placeholder: "john@farm.com",
                required: true,
                "data-ocid": "settings.profile.email_input"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "profile-location", children: t("farmLocation") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "profile-location",
              value: farmLocation,
              onChange: (e) => setFarmLocation(e.target.value),
              placeholder: "Kano, Nigeria",
              required: true,
              "data-ocid": "settings.profile.location_input"
            }
          )
        ] }),
        profile && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: t("role") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 h-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(RoleBadge, { role: profile.role }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: language === "ha" ? "(Ana kula da matsayi ta admin)" : "(Managed by admin)" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end pt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            disabled: updateMutation.isPending,
            "data-ocid": "settings.profile.save_button",
            children: updateMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }),
              t("save"),
              "…"
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "mr-2 h-4 w-4" }),
              t("save")
            ] })
          }
        ) })
      ]
    }
  );
}
function ThemeSection() {
  const { language } = useLanguage();
  const { theme, setTheme } = useTheme();
  const options = [
    {
      value: "light",
      label: "Light",
      labelHa: "Haske",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Sun, { className: "h-5 w-5" })
    },
    {
      value: "dark",
      label: "Dark",
      labelHa: "Duhu",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Moon, { className: "h-5 w-5" })
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "settings.theme.section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3 max-w-xs", children: options.map((opt) => {
      const active = theme === opt.value;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => setTheme(opt.value),
          "data-ocid": `settings.theme.${opt.value}_toggle`,
          className: `relative flex flex-col items-center gap-2 rounded-lg border-2 px-4 py-4 transition-smooth cursor-pointer
                ${active ? "border-primary bg-primary/5" : "border-border bg-background hover:border-primary/40 hover:bg-muted/40"}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: active ? "text-primary" : "text-muted-foreground",
                children: opt.icon
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `text-sm font-medium ${active ? "text-primary" : "text-foreground"}`,
                children: language === "ha" ? opt.labelHa : opt.label
              }
            ),
            active && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute right-2 top-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-2.5 w-2.5 text-primary-foreground" }) })
          ]
        },
        opt.value
      );
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: language === "ha" ? "Ana ajiye zaɓi a na'urar ku" : "Your preference is saved automatically to this device" })
  ] });
}
function LanguageSection() {
  const { language, setLanguage } = useLanguage();
  const options = [
    { value: "en", label: "English", native: "English", flag: "🇬🇧" },
    { value: "ha", label: "Hausa", native: "Hausa", flag: "🇳🇬" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "settings.language.section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3 max-w-xs", children: options.map((opt) => {
      const active = language === opt.value;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => setLanguage(opt.value),
          "data-ocid": `settings.language.${opt.value}_toggle`,
          className: `relative flex flex-col items-center gap-2 rounded-lg border-2 px-4 py-4 transition-smooth cursor-pointer
                ${active ? "border-primary bg-primary/5" : "border-border bg-background hover:border-primary/40 hover:bg-muted/40"}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: opt.flag }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `text-sm font-medium ${active ? "text-primary" : "text-foreground"}`,
                children: opt.native
              }
            ),
            active && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute right-2 top-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-2.5 w-2.5 text-primary-foreground" }) })
          ]
        },
        opt.value
      );
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: language === "ha" ? "Ana ajiye zaɓin harshe a na'urar ku" : "Language preference is saved to this device" })
  ] });
}
function AdminUsersSection() {
  const { t, language } = useLanguage();
  const { actor, isFetching: actorLoading } = useActor();
  const qc = useQueryClient();
  const [pendingRoles, setPendingRoles] = reactExports.useState({});
  const usersQuery = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listUsers();
    },
    enabled: !!actor && !actorLoading,
    staleTime: 3e4
  });
  const updateRoleMutation = useMutation({
    mutationFn: async ({
      targetId,
      newRole
    }) => {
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
      ue.success(
        language === "ha" ? "An sabunta matsayi!" : "Role updated successfully!"
      );
    },
    onError: () => {
      ue.error(
        language === "ha" ? "Kuskure wajen sabunta matsayi." : "Failed to update role."
      );
    }
  });
  if (usersQuery.isLoading || actorLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-2 py-4 text-muted-foreground",
        "data-ocid": "settings.users.loading_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", children: t("loading") })
        ]
      }
    );
  }
  if (usersQuery.isError) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-2 py-4 text-destructive",
        "data-ocid": "settings.users.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-4 w-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", children: language === "ha" ? "Kuskure wajen loda masu amfani." : "Failed to load users." })
        ]
      }
    );
  }
  const users = usersQuery.data ?? [];
  if (users.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "rounded-lg border border-border bg-muted/30 py-8 text-center",
        "data-ocid": "settings.users.empty_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: language === "ha" ? "Ba a sami masu amfani ba." : "No users found." })
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "settings.users.list", children: users.map((user, idx) => {
    const id = user.id.toString();
    const selectedRole = pendingRoles[id] ?? user.role;
    const isDirty = pendingRoles[id] !== void 0 && pendingRoles[id] !== user.role;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-border bg-background px-4 py-3",
        "data-ocid": `settings.users.item.${idx + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-sm", children: user.name.charAt(0).toUpperCase() }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground text-sm truncate", children: user.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: user.email })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: selectedRole,
                onValueChange: (val) => {
                  setPendingRoles((prev) => ({ ...prev, [id]: val }));
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    SelectTrigger,
                    {
                      className: "w-32 h-8 text-sm",
                      "data-ocid": `settings.users.role_select.${idx + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-3.5 w-3.5 opacity-50" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: Role.Admin, children: t("admin") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: Role.Manager, children: t("manager") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: Role.Worker, children: t("worker") })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                variant: isDirty ? "default" : "outline",
                disabled: !isDirty || updateRoleMutation.isPending,
                onClick: () => updateRoleMutation.mutate({
                  targetId: user.id,
                  newRole: selectedRole
                }),
                "data-ocid": `settings.users.update_button.${idx + 1}`,
                children: [
                  updateRoleMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3.5 w-3.5" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1.5", children: t("save") })
                ]
              }
            )
          ] })
        ]
      },
      id
    );
  }) });
}
function SettingsPage() {
  const { t, language } = useLanguage();
  const { role } = useAuth();
  const isAdmin = role === Role.Admin;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "settings.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { className: "h-5 w-5 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: t("settings") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: language === "ha" ? "Saita bayanan ku da son rai" : "Manage your preferences and account" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SettingsSection,
      {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-4 w-4 text-primary" }),
        title: t("myProfile"),
        description: language === "ha" ? "Sabunta sunan ku, imel, da wurin gonarka" : "Update your name, email, and farm location",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProfileSection, {})
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SettingsSection,
      {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Palette, { className: "h-4 w-4 text-primary" }),
        title: t("darkMode"),
        description: language === "ha" ? "Zaɓi yanayin haske ko duhu" : "Choose between light and dark appearance",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ThemeSection, {})
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SettingsSection,
      {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "h-4 w-4 text-primary" }),
        title: t("language"),
        description: language === "ha" ? "Canza harshen shafin" : "Switch the application language",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(LanguageSection, {})
      }
    ),
    isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx(
      SettingsSection,
      {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-4 w-4 text-primary" }),
        title: t("manageUsers"),
        description: language === "ha" ? "Kalli duk masu amfani kuma sabunta matsayinsu" : "View all registered users and update their roles",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(AdminUsersSection, {})
      }
    )
  ] });
}
export {
  SettingsPage as default
};
