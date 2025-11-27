import { useAuth } from "@/lib/auth";
import { PROJECTS } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ClipboardList, AlertCircle, Users, Package } from "lucide-react";

export default function SiteEngineerDashboard() {
  const { user } = useAuth();
  const project = PROJECTS[0];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-heading font-bold text-foreground">Welcome, {user?.name}</h2>
        <p className="text-muted-foreground mt-1">Site: {project.name}</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-primary text-primary-foreground">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-white/10 rounded-lg">
              <ClipboardList size={24} />
            </div>
            <div>
              <p className="text-sm font-medium opacity-80">Daily Logs</p>
              <h3 className="text-3xl font-bold">12</h3>
              <p className="text-xs opacity-75">This Month</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-orange-100 text-orange-600 rounded-lg">
              <Package size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Material Requests</p>
              <h3 className="text-3xl font-bold">8</h3>
              <p className="text-xs text-muted-foreground">Pending</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-green-100 text-green-600 rounded-lg">
              <Users size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Attendance</p>
              <h3 className="text-3xl font-bold">95%</h3>
              <p className="text-xs text-muted-foreground">This Week</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-red-100 text-red-600 rounded-lg">
              <AlertCircle size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Issues</p>
              <h3 className="text-3xl font-bold">2</h3>
              <p className="text-xs text-muted-foreground">Require Attention</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Project Info */}
      <Card className="shadow-lg border-l-4 border-l-primary">
        <CardHeader>
          <CardTitle className="font-heading">Current Project</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-xs uppercase text-muted-foreground font-medium">Project Name</p>
              <p className="text-lg font-bold mt-1">{project.name}</p>
            </div>
            <div>
              <p className="text-xs uppercase text-muted-foreground font-medium">Location</p>
              <p className="text-lg font-bold mt-1">{project.location}</p>
            </div>
            <div>
              <p className="text-xs uppercase text-muted-foreground font-medium">Progress</p>
              <p className="text-lg font-bold mt-1 text-primary">{project.progress}%</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
