import { useAuth } from "@/lib/auth";
import { PROJECTS, DAILY_LOGS } from "@/lib/mock-data";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Calendar, Sun, Cloud, CloudRain } from "lucide-react";
import { Link } from "wouter";
import ClientDashboard from "./dashboards/client-dashboard";
import ProjectCoordinatorDashboard from "./dashboards/project-coordinator-dashboard";
import SalesDashboard from "./dashboards/sales-dashboard";
import VendorDashboard from "./dashboards/vendor-dashboard";
import ArchitectDashboard from "./dashboards/architect-dashboard";
import StructuralEngineerDashboard from "./dashboards/structural-engineer-dashboard";
import AccountantDashboard from "./dashboards/accountant-dashboard";
import AdminDashboard from "./dashboards/admin-dashboard";

function SiteEngineerDashboard() {
  const project = PROJECTS[0];

  const getWeatherIcon = (weather: string) => {
    switch(weather) {
      case 'Sunny': return <Sun size={16} className="text-yellow-500" />;
      case 'Rainy': return <CloudRain size={16} className="text-blue-500" />;
      default: return <Cloud size={16} className="text-gray-400" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-heading font-bold text-foreground">Daily Site Logs</h2>
          <p className="text-sm text-muted-foreground mt-1">{project.name}</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90" asChild>
          <Link href="/daily-logs/new"><Plus size={16} className="mr-2"/> Add Log</Link>
        </Button>
      </div>

      <div className="space-y-4">
        {DAILY_LOGS.filter(log => log.projectId === project.id).map((log) => (
          <Card key={log.id} className="border-l-4 border-l-primary hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                  <Calendar size={16} className="text-primary" />
                  <span className="text-sm font-bold">{log.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  {getWeatherIcon(log.weather)}
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded font-medium">{log.weather}</span>
                </div>
              </div>
              <p className="text-sm text-foreground mb-3">{log.notes}</p>
              
              {log.images.length > 0 && (
                <div className="flex gap-2 mt-3">
                  {log.images.map((img, i) => (
                    <img key={i} src={img} alt={`log-${i}`} className="w-20 h-20 object-cover rounded-md border border-border hover:border-primary transition-colors" />
                  ))}
                </div>
              )}
              
              <div className="mt-3 text-right">
                <p className="text-xs text-muted-foreground">Progress: <span className="font-bold text-primary">{log.progressUpdate}%</span></p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  
  if (!user) return null;

  // Route to specific dashboard based on role
  switch (user.role) {
    case 'client':
      return <ClientDashboard />;
    case 'site_engineer':
      return <SiteEngineerDashboard />;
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
