import { useAuth } from "@/lib/auth";
import { PROJECTS, MATERIAL_REQUESTS } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, Plus, LayoutGrid, List, AlertCircle, Package, Briefcase, Truck, TrendingUp, BarChart3 } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

export default function ProjectCoordinatorDashboard() {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredProjects = PROJECTS.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          project.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || project.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const pendingRequests = MATERIAL_REQUESTS.filter(r => r.status === 'Pending');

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
              <p className="text-sm font-medium text-muted-foreground">Procurement</p>
              <h3 className="text-3xl font-bold">{pendingRequests.length}</h3>
              <p className="text-xs text-muted-foreground">Pending Approvals</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
              <Truck size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Logistics</p>
              <h3 className="text-3xl font-bold">3</h3>
              <p className="text-xs text-muted-foreground">Deliveries Today</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-red-100 text-red-600 rounded-lg">
              <AlertCircle size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Risks</p>
              <h3 className="text-3xl font-bold">2</h3>
              <p className="text-xs text-muted-foreground">Critical Delays</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Procurement & Action Center */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="h-full border-l-4 border-l-orange-500 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="font-heading flex items-center gap-2 text-lg">
                <Package size={22} className="text-orange-500" /> Pending Approvals
              </CardTitle>
              <p className="text-xs text-muted-foreground mt-2">{pendingRequests.length} items awaiting your decision</p>
            </CardHeader>
            <CardContent>
               <div className="space-y-3 max-h-96 overflow-y-auto">
                 {pendingRequests.length === 0 ? (
                   <div className="text-center p-6 text-muted-foreground">
                     <Package size={32} className="mx-auto opacity-20 mb-2" />
                     <p className="text-sm italic">All caught up! No pending requests.</p>
                   </div>
                 ) : (
                   pendingRequests.map(req => (
                     <div key={req.id} className="p-4 border border-orange-100 rounded-lg bg-gradient-to-br from-orange-50/50 to-background hover:shadow-md transition-shadow">
                       <div className="flex justify-between items-start mb-3">
                         <div>
                           <span className="font-bold text-sm text-foreground block">{req.item}</span>
                           <p className="text-xs text-muted-foreground mt-1 font-medium">
                             {req.quantity} {req.unit} needed by <span className="text-primary">{req.neededBy}</span>
                           </p>
                         </div>
                         <span className="text-xs bg-orange-500 text-white px-2 py-1 rounded-full font-bold">!</span>
                       </div>
                       <div className="flex gap-2">
                         <Button size="sm" className="flex-1 bg-green-600 hover:bg-green-700 text-white h-8 text-xs font-semibold">✓ Approve</Button>
                         <Button size="sm" className="flex-1 bg-red-100 text-red-600 hover:bg-red-200 h-8 text-xs font-semibold">✕ Reject</Button>
                       </div>
                     </div>
                   ))
                 )}
               </div>
               <Button variant="ghost" className="w-full mt-4 text-sm font-medium">View All Requests →</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-heading flex items-center gap-2">
                 <BarChart3 size={20} /> Quick Links
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="secondary" className="w-full justify-start" asChild>
                <Link href="/analytics">
                  <TrendingUp size={16} className="mr-2" /> View Cost Analytics
                </Link>
              </Button>
              <Button variant="secondary" className="w-full justify-start">
                <Truck size={16} className="mr-2" /> Vendor Directory
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Project List (Main Work Area) */}
        <div className="lg:col-span-2 space-y-6">
           <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-heading font-bold text-foreground">Project Portfolio</h2>
              <p className="text-muted-foreground">Select a project to manage details.</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                 <List size={16} className="mr-2" /> List View
              </Button>
              <Button className="bg-primary hover:bg-primary/90">
                <Plus size={16} className="mr-2" /> New Project
              </Button>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 bg-card p-4 rounded-lg border shadow-sm">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
              <Input 
                placeholder="Search projects..." 
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="w-full md:w-48">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <Filter size={16} className="mr-2 text-muted-foreground" />
                  <SelectValue placeholder="Filter Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="Planning">Planning</SelectItem>
                  <SelectItem value="Construction">Construction</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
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
    </div>
  );
}
