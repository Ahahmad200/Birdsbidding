import {
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { Layout } from "./components/Layout";
import { PageLoader } from "./components/ui/LoadingSpinner";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

// Lazy imports for page-level code splitting
import { Suspense, lazy } from "react";

const DashboardPage = lazy(() => import("./pages/DashboardPage"));
const CropsPage = lazy(() => import("./pages/CropsPage"));
const LivestockPage = lazy(() => import("./pages/LivestockPage"));
const InventoryPage = lazy(() => import("./pages/InventoryPage"));
const TasksPage = lazy(() => import("./pages/TasksPage"));
const FinancesPage = lazy(() => import("./pages/FinancesPage"));
const ReportsPage = lazy(() => import("./pages/ReportsPage"));
const SettingsPage = lazy(() => import("./pages/SettingsPage"));

function Loader() {
  return <PageLoader label="Loading..." />;
}

function withSuspense(Component: React.ComponentType) {
  return function WrappedComponent() {
    return (
      <Suspense fallback={<Loader />}>
        <Component />
      </Suspense>
    );
  };
}

// Root route
const rootRoute = createRootRoute();

// Auth routes (no layout)
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: LoginPage,
});

const registerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/register",
  component: RegisterPage,
});

// Protected layout route
const layoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "layout",
  component: Layout,
});

// Redirect index → dashboard
const indexRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/",
  beforeLoad: () => {
    throw redirect({ to: "/dashboard" });
  },
  component: () => null,
});

const dashboardRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/dashboard",
  component: withSuspense(DashboardPage),
});

const cropsRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/crops",
  component: withSuspense(CropsPage),
});

const livestockRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/livestock",
  component: withSuspense(LivestockPage),
});

const inventoryRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/inventory",
  component: withSuspense(InventoryPage),
});

const tasksRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/tasks",
  component: withSuspense(TasksPage),
});

const financesRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/finances",
  component: withSuspense(FinancesPage),
});

const reportsRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/reports",
  component: withSuspense(ReportsPage),
});

const settingsRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/settings",
  component: withSuspense(SettingsPage),
});

const routeTree = rootRoute.addChildren([
  loginRoute,
  registerRoute,
  layoutRoute.addChildren([
    indexRoute,
    dashboardRoute,
    cropsRoute,
    livestockRoute,
    inventoryRoute,
    tasksRoute,
    financesRoute,
    reportsRoute,
    settingsRoute,
  ]),
]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
