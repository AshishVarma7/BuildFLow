import { useRoute, Link } from "wouter";
import { PROJECTS, DAILY_LOGS, MATERIAL_REQUESTS } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Calendar, MapPin, DollarSign, FileText, Box, CheckSquare, HardHat } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/lib/auth";

export default function ProjectDetails() {
  const [, params] = useRoute("/projects/:id");
  const { user } = useAuth();
  const project = PROJECTS.find(p => p.id === params?.id);

  if (!project) return <div className="p-8">Project not found</div>;

  const projectLogs = DAILY_LOGS.filter(l => l.projectId === project.id);
  const projectMaterials = MATERIAL_REQUESTS.filter(m => m.projectId === project.id);

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div>
        <Link href="/projects" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-4 transition-colors">
          <ArrowLeft size={16} className="mr-1" /> Back to Projects
        </Link>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-4xl font-heading font-bold text-foreground">{project.name}</h1>
            <div className="flex items-center gap-2 text-muted-foreground mt-2">
              <MapPin size={16} />
              <span>{project.location}</span>
              <span className="mx-2">•</span>
              <span>{project.clientName}</span>
            </div>
          </div>
          <div className="flex gap-3">
            {user?.role === 'client' && (
               <Button className="bg-primary hover:bg-primary/90">Raise Change Request</Button>
            )}
            {(user?.role === 'site_engineer' || user?.role === 'project_coordinator') && (
               <Button className="bg-accent hover:bg-accent/90 text-white">
                 <HardHat size={16} className="mr-2" /> Add Daily Log
               </Button>
            )}
          </div>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-sidebar text-sidebar-foreground border-none">
          <CardContent className="p-6">
            <p className="text-sm opacity-70 uppercase tracking-wider">Status</p>
            <p className="text-2xl font-bold mt-1 flex items-center gap-2">
              <span className={`w-3 h-3 rounded-full ${
                project.status === 'Construction' ? 'bg-accent' : 'bg-blue-500'
              }`}></span>
              {project.status}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground uppercase tracking-wider">Budget Used</p>
            <p className="text-2xl font-heading font-bold mt-1">
              ${(project.spent / 1000).toFixed(1)}k <span className="text-sm text-muted-foreground font-sans font-normal">/ ${(project.budget / 1000).toFixed(0)}k</span>
            </p>
            <div className="h-1 w-full bg-secondary mt-3 rounded-full overflow-hidden">
              <div className="h-full bg-primary" style={{ width: `${(project.spent / project.budget) * 100}%` }}></div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground uppercase tracking-wider">Progress</p>
            <p className="text-2xl font-heading font-bold mt-1">{project.progress}%</p>
            <div className="h-1 w-full bg-secondary mt-3 rounded-full overflow-hidden">
              <div className="h-full bg-accent" style={{ width: `${project.progress}%` }}></div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground uppercase tracking-wider">Start Date</p>
            <p className="text-2xl font-heading font-bold mt-1">{project.startDate}</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs Content */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="w-full justify-start h-12 bg-transparent border-b rounded-none p-0 space-x-8">
          <TabsTrigger value="overview" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:bg-transparent px-0 py-3 font-heading tracking-wide text-lg">Overview</TabsTrigger>
          <TabsTrigger value="logs" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:bg-transparent px-0 py-3 font-heading tracking-wide text-lg">Daily Logs</TabsTrigger>
          <TabsTrigger value="materials" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:bg-transparent px-0 py-3 font-heading tracking-wide text-lg">Material Requests</TabsTrigger>
          <TabsTrigger value="docs" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:bg-transparent px-0 py-3 font-heading tracking-wide text-lg">Documents</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="font-heading">Project Gallery</CardTitle>
                </CardHeader>
                <CardContent>
                   <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                     <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
                       <img src={project.image} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"/>
                     </div>
                     {projectLogs.flatMap(l => l.images).slice(0, 5).map((img, i) => (
                       <div key={i} className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
                         <img src={img} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"/>
                       </div>
                     ))}
                   </div>
                </CardContent>
              </Card>
            </div>
            
            <div>
              <Card>
                 <CardHeader>
                   <CardTitle className="font-heading">Team</CardTitle>
                 </CardHeader>
                 <CardContent className="space-y-4">
                   {[
                     { role: "Project Coordinator", name: "Paul Coordinator" },
                     { role: "Site Engineer", name: "Sam Site" },
                     { role: "Architect", name: "Alice Architect" },
                   ].map((member, i) => (
                     <div key={i} className="flex items-center gap-3 p-2 hover:bg-muted rounded-md transition-colors">
                       <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                         {member.name.charAt(0)}
                       </div>
                       <div>
                         <p className="text-sm font-medium">{member.name}</p>
                         <p className="text-xs text-muted-foreground">{member.role}</p>
                       </div>
                     </div>
                   ))}
                 </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="logs" className="mt-6">
          <div className="space-y-4">
            {projectLogs.map((log) => (
              <Card key={log.id}>
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row justify-between md:items-start gap-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <Badge variant="outline" className="bg-primary/5 border-primary/20 text-primary">
                          <Calendar size={12} className="mr-1" /> {log.date}
                        </Badge>
                        <Badge variant="secondary">
                          {log.weather}
                        </Badge>
                      </div>
                      <p className="text-foreground/90 mt-2">{log.notes}</p>
                      
                      {log.images.length > 0 && (
                        <div className="flex gap-2 mt-4">
                          {log.images.map((img, i) => (
                            <img key={i} src={img} className="w-24 h-24 object-cover rounded-md border" />
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="text-right min-w-[100px]">
                      <span className="text-xs text-muted-foreground uppercase">Progress</span>
                      <p className="text-xl font-bold text-primary">{log.progressUpdate}%</p>
                      <p className="text-xs text-muted-foreground mt-1">By {log.author}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="materials" className="mt-6">
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-muted text-muted-foreground font-heading uppercase text-xs">
                    <tr>
                      <th className="px-6 py-4">Item</th>
                      <th className="px-6 py-4">Quantity</th>
                      <th className="px-6 py-4">Needed By</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Requested By</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {projectMaterials.map((req) => (
                      <tr key={req.id} className="hover:bg-muted/20">
                        <td className="px-6 py-4 font-medium">{req.item}</td>
                        <td className="px-6 py-4">{req.quantity} {req.unit}</td>
                        <td className="px-6 py-4">{req.neededBy}</td>
                        <td className="px-6 py-4">
                          <Badge variant={req.status === 'Approved' ? 'default' : 'secondary'}>
                            {req.status}
                          </Badge>
                        </td>
                        <td className="px-6 py-4">{req.requestedBy}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="docs" className="mt-6">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {['Floor Plan.pdf', 'Structural Drawing.pdf', 'Contract v1.pdf', 'BOQ_Final.xlsx'].map((doc, i) => (
               <Card key={i} className="hover:border-primary cursor-pointer transition-colors">
                 <CardContent className="p-6 flex flex-col items-center text-center gap-3">
                   <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center text-foreground/50">
                     <FileText size={24} />
                   </div>
                   <p className="text-sm font-medium truncate w-full">{doc}</p>
                   <p className="text-xs text-muted-foreground">Uploaded 2 days ago</p>
                 </CardContent>
               </Card>
             ))}
           </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
