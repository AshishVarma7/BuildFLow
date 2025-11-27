import { useAuth } from "@/lib/auth";
import { PROJECTS, MATERIAL_REQUESTS } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle, Package, Briefcase, Truck, TrendingUp } from "lucide-react";
import { Link } from "wouter";

export default function ProjectCoordinatorDashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      {/* Enhanced Metrics Header */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-primary text-primary-foreground">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-white/10 rounded-lg">
              <Briefcase size={24} />
            </div>
            <div>
              <p className="text-sm font-medium opacity-80">Active Projects</p>
              <h3 className="text-3xl font-bold">{PROJECTS.filter(p => p.status === 'Construction').length}</h3>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-orange-100 text-orange-600 rounded-lg">
              <Package size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Material Requests</p>
              <h3 className="text-3xl font-bold">{MATERIAL_REQUESTS.length}</h3>
              <p className="text-xs text-muted-foreground">All Time</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
              <Truck size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Deliveries Today</p>
              <h3 className="text-3xl font-bold">3</h3>
              <p className="text-xs text-muted-foreground">In Transit</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-red-100 text-red-600 rounded-lg">
              <AlertCircle size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Critical Issues</p>
              <h3 className="text-3xl font-bold">2</h3>
              <p className="text-xs text-muted-foreground">Require Attention</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="shadow-lg border-l-4 border-l-accent">
          <CardHeader>
            <CardTitle className="font-heading flex items-center gap-2">
              <Package size={22} className="text-accent" /> Go to Procurement
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">Manage all material requests, approvals, and order tracking</p>
            <Button className="w-full bg-accent hover:bg-accent/90" asChild>
              <Link href="/procurement">View Procurement Dashboard →</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-l-4 border-l-primary">
          <CardHeader>
            <CardTitle className="font-heading flex items-center gap-2">
              <TrendingUp size={22} className="text-primary" /> Analytics & Reports
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">View cost trends, BOQ variance, and project analytics</p>
            <Button className="w-full bg-primary hover:bg-primary/90" asChild>
              <Link href="/analytics">View Analytics →</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* All Projects */}
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-heading font-bold text-foreground">All Projects</h2>
          <p className="text-muted-foreground mt-1">Click on any project to view details and manage tasks</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project) => (
            <Link key={project.id} href={`/projects/${project.id}`}>
              <Card className="group cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden h-full flex flex-col border-l-4 border-l-transparent hover:border-l-primary">
                <div className="h-48 relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60"></div>
                  <div className="absolute bottom-3 left-3 text-white">
                    <h3 className="font-heading text-xl font-bold tracking-wide">{project.name}</h3>
                    <p className="text-xs opacity-90">{project.location}</p>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wider ${
                      project.status === 'Construction' ? 'bg-accent text-white' : 
                      project.status === 'Planning' ? 'bg-blue-500 text-white' : 
                      'bg-gray-500 text-white'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col gap-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground text-xs uppercase">Client</p>
                      <p className="font-medium">{project.clientName}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-muted-foreground text-xs uppercase">Start Date</p>
                      <p className="font-medium">{project.startDate}</p>
                    </div>
                  </div>
                  
                  <div className="mt-auto space-y-2">
                    <div className="flex justify-between text-xs font-medium">
                      <span>Completion</span>
                      <span>{project.progress}%</span>
                    </div>
                    <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary" 
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
