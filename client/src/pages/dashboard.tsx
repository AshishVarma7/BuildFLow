import { useAuth } from "@/lib/auth";
import { useLocation } from "wouter";
import ClientDashboard from "./dashboards/client-dashboard";
import ProjectCoordinatorDashboard from "./dashboards/project-coordinator-dashboard";
import SalesDashboard from "./dashboards/sales-dashboard";
import VendorDashboard from "./dashboards/vendor-dashboard";
import ArchitectDashboard from "./dashboards/architect-dashboard";
import StructuralEngineerDashboard from "./dashboards/structural-engineer-dashboard";
import AccountantDashboard from "./dashboards/accountant-dashboard";
import AdminDashboard from "./dashboards/admin-dashboard";

export default function Dashboard() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  
  if (!user) return null;

  // Redirect site engineers to projects
  if (user.role === 'site_engineer') {
    setLocation("/projects");
    return null;
  }

  // Route to specific dashboard based on role
  switch (user.role) {
    case 'client':
      return <ClientDashboard />;
    case 'project_coordinator':
      return <ProjectCoordinatorDashboard />;
    case 'sales_manager':
    case 'sales_person':
      return <SalesDashboard />;
    case 'vendor':
      return <VendorDashboard />;
    case 'architect':
      return <ArchitectDashboard />;
    case 'structural_engineer':
      return <StructuralEngineerDashboard />;
    case 'accountant':
      return <AccountantDashboard />;
    case 'admin':
      return <AdminDashboard />;
    default:
      return <ProjectCoordinatorDashboard />;
  }
}
