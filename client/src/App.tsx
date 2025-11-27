import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider, useAuth } from "@/lib/auth";
import NotFound from "@/pages/not-found";
import Login from "@/pages/login";
import Landing from "@/pages/landing";
import Dashboard from "@/pages/dashboard";
import Projects from "@/pages/projects";
import ProjectDetails from "@/pages/project-details";
import DailyLogForm from "@/pages/daily-log-form";
import MaterialRequestForm from "@/pages/material-request-form";
import LeadsPage from "@/pages/leads";
import DocumentsPage from "@/pages/documents";
import TeamPage from "@/pages/team";
import AttendancePage from "@/pages/attendance";
import AnalyticsPage from "@/pages/analytics";
import ProcurementPage from "@/pages/procurement";
import DailyLogsPage from "@/pages/daily-logs";
import AppShell from "@/components/layout/app-shell";

function PublicRoute() {
  const { user, isLoading } = useAuth();
  const [location, setLocation] = useLocation();

  if (isLoading) return null;

  if (user) {
    setLocation("/dashboard");
    return null;
  }

  // Show landing page if not logged in
  return <Landing />;
}

function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  const { user, isLoading } = useAuth();
  const [, setLocation] = useLocation();

  if (isLoading) {
    return <div className="min-h-screen" />;
  }

  if (!user) {
    setLocation("/login");
    return null;
  }

  return (
    <AppShell>
      <Component />
    </AppShell>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/landing">
        <Landing />
      </Route>
      <Route path="/">
        <PublicRoute />
      </Route>
      <Route path="/login">
        <Login />
      </Route>
      <Route path="/dashboard">
        <ProtectedRoute component={Dashboard} />
      </Route>
      <Route path="/projects">
        <ProtectedRoute component={Projects} />
      </Route>
      <Route path="/projects/:id">
        <ProtectedRoute component={ProjectDetails} />
      </Route>
      <Route path="/daily-logs/new">
        <ProtectedRoute component={DailyLogForm} />
      </Route>
      <Route path="/materials/new">
        <ProtectedRoute component={MaterialRequestForm} />
      </Route>
      <Route path="/leads">
        <ProtectedRoute component={LeadsPage} />
      </Route>
      <Route path="/documents">
        <ProtectedRoute component={DocumentsPage} />
      </Route>
      <Route path="/team">
        <ProtectedRoute component={TeamPage} />
      </Route>
      <Route path="/attendance">
        <ProtectedRoute component={AttendancePage} />
      </Route>
      <Route path="/analytics">
        <ProtectedRoute component={AnalyticsPage} />
      </Route>
      <Route path="/procurement">
        <ProtectedRoute component={ProcurementPage} />
      </Route>
      <Route path="/daily-logs">
        <ProtectedRoute component={DailyLogsPage} />
      </Route>
      {/* Add more routes here as we build them */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router />
        <Toaster />
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
