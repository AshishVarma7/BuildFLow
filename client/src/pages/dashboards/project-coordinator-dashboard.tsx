import { useAuth } from "@/lib/auth";
import { PROJECTS, MATERIAL_REQUESTS } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Package, AlertCircle, CheckCircle2, Truck, FileText, Plus } from "lucide-react";
import { Link } from "wouter";

export default function ProjectCoordinatorDashboard() {
  const { user } = useAuth();
  const pendingRequests = MATERIAL_REQUESTS.filter(r => r.status === 'Pending');

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold text-foreground">Project Control</h1>
          <p className="text-muted-foreground">Oversee procurement, approvals, and timelines.</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Plus size={16} className="mr-2" /> New Purchase Order
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6 flex flex-col items-center text-center gap-2">
             <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-2">
               <Package size={24} />
             </div>
             <h3 className="text-2xl font-bold">{pendingRequests.length}</h3>
             <p className="text-xs text-muted-foreground uppercase tracking-wider">Pending Requests</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex flex-col items-center text-center gap-2">
             <div className="w-12 h-12 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center mb-2">
               <AlertCircle size={24} />
             </div>
             <h3 className="text-2xl font-bold">3</h3>
             <p className="text-xs text-muted-foreground uppercase tracking-wider">Delayed Tasks</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex flex-col items-center text-center gap-2">
             <div className="w-12 h-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center mb-2">
               <CheckCircle2 size={24} />
             </div>
             <h3 className="text-2xl font-bold">12</h3>
             <p className="text-xs text-muted-foreground uppercase tracking-wider">Approvals Today</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex flex-col items-center text-center gap-2">
             <div className="w-12 h-12 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center mb-2">
               <Truck size={24} />
             </div>
             <h3 className="text-2xl font-bold">5</h3>
             <p className="text-xs text-muted-foreground uppercase tracking-wider">Deliveries Due</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Pending Approvals */}
        <Card className="h-full">
          <CardHeader>
            <CardTitle className="font-heading">Pending Material Approvals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingRequests.length === 0 ? (
                <p className="text-muted-foreground text-sm italic">No pending requests.</p>
              ) : (
                pendingRequests.map((req) => (
                  <div key={req.id} className="flex items-center justify-between p-4 border rounded-lg bg-card hover:shadow-md transition-shadow">
                    <div>
                      <p className="font-bold text-sm">{req.item}</p>
                      <p className="text-xs text-muted-foreground">Qty: {req.quantity} {req.unit} • By {req.requestedBy}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="h-8 text-xs border-red-200 text-red-600 hover:bg-red-50">Reject</Button>
                      <Button size="sm" className="h-8 text-xs bg-green-600 hover:bg-green-700">Approve</Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Project Status Overview */}
        <Card className="h-full">
          <CardHeader>
            <CardTitle className="font-heading">Project Status Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {PROJECTS.map((project) => (
                <div key={project.id} className="space-y-2">
                   <div className="flex justify-between text-sm">
                     <span className="font-medium">{project.name}</span>
                     <span className={`text-xs px-2 py-0.5 rounded-full ${
                       project.status === 'Construction' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'
                     }`}>{project.status}</span>
                   </div>
                   <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${
                          project.progress > 70 ? 'bg-green-500' : project.progress > 30 ? 'bg-blue-500' : 'bg-orange-500'
                        }`} 
                        style={{ width: `${project.progress}%` }} 
                      />
                   </div>
                   <div className="flex justify-between text-xs text-muted-foreground">
                     <span>Deadline: {project.startDate}</span>
                     <span>{project.progress}% Complete</span>
                   </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
