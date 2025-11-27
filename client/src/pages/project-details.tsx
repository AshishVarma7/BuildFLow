import { useRoute, Link } from "wouter";
import { PROJECTS, DAILY_LOGS, MATERIAL_REQUESTS, BOQ_DATA } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Calendar, MapPin, DollarSign, FileText, Box, CheckSquare, HardHat, Upload, Layers, FileImage, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/lib/auth";

export default function ProjectDetails() {
  const [, params] = useRoute("/projects/:id");
  const { user } = useAuth();
  const project = PROJECTS.find(p => p.id === params?.id);

  if (!project) return <div className="p-8">Project not found</div>;

  const projectLogs = DAILY_LOGS.filter(l => l.projectId === project.id);
  const projectMaterials = MATERIAL_REQUESTS.filter(m => m.projectId === project.id);
  const projectBOQ = BOQ_DATA.filter(b => b.projectId === project.id);

  const isArchitect = user?.role === 'architect';
  const isStructural = user?.role === 'structural_engineer';
  const isAccountant = user?.role === 'accountant';
  const isSiteEngineer = user?.role === 'site_engineer';
  const isPC = user?.role === 'project_coordinator';

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div>
        <Link href="/dashboard" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-4 transition-colors">
          <ArrowLeft size={16} className="mr-1" /> Back to Dashboard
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
            {(isSiteEngineer || isPC) && (
               <Button className="bg-accent hover:bg-accent/90 text-white">
                 <HardHat size={16} className="mr-2" /> Add Daily Log
               </Button>
            )}
            {(isArchitect || isStructural) && (
               <Button className="bg-primary hover:bg-primary/90">
                 <Upload size={16} className="mr-2" /> Upload Document
               </Button>
            )}
          </div>
        </div>
      </div>

      {/* Overview Cards - Hidden for Design Roles */}
      {!isArchitect && !isStructural && (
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
                ₹{(project.spent / 100000).toFixed(1)}L <span className="text-sm text-muted-foreground font-sans font-normal">/ ₹{(project.budget / 100000).toFixed(0)}L</span>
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
      )}

      {/* Tabs Content - Customized by Role */}
      <Tabs defaultValue={isArchitect ? "designs" : isStructural ? "reports" : "overview"} className="w-full">
        <TabsList className="w-full justify-start h-12 bg-transparent border-b rounded-none p-0 space-x-8 overflow-x-auto">
          {!isArchitect && !isStructural && (
            <TabsTrigger value="overview" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:bg-transparent px-0 py-3 font-heading tracking-wide text-lg">Overview</TabsTrigger>
          )}
          
          {/* Architect Tabs */}
          {isArchitect && (
             <TabsTrigger value="designs" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:bg-transparent px-0 py-3 font-heading tracking-wide text-lg">Design & Plans</TabsTrigger>
          )}

          {/* Structural Tabs */}
          {isStructural && (
             <TabsTrigger value="reports" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:bg-transparent px-0 py-3 font-heading tracking-wide text-lg">Site Reports</TabsTrigger>
          )}

          {/* Common Tabs (conditionally hidden) */}
          {!isArchitect && !isStructural && !isAccountant && (
             <>
               <TabsTrigger value="boq" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:bg-transparent px-0 py-3 font-heading tracking-wide text-lg">BOQ & Costs</TabsTrigger>
               <TabsTrigger value="logs" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:bg-transparent px-0 py-3 font-heading tracking-wide text-lg">Daily Logs</TabsTrigger>
               <TabsTrigger value="materials" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:bg-transparent px-0 py-3 font-heading tracking-wide text-lg">Material Requests</TabsTrigger>
             </>
          )}

          {/* Docs Tab (Everyone sees this differently maybe, but generally available) */}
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
                     { role: "Project Coordinator", name: "Project Coordinator" },
                     { role: "Site Engineer", name: "Site Engineer" },
                     { role: "Architect", name: "Senior Architect" },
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

        <TabsContent value="designs" className="mt-6">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <Card>
               <CardHeader>
                 <CardTitle className="font-heading flex items-center gap-2"><Layers size={18}/> 2D Layouts</CardTitle>
               </CardHeader>
               <CardContent className="space-y-4">
                 {['Ground Floor Plan.pdf', 'First Floor Electrical.pdf', 'Plumbing Layout.pdf'].map((doc, i) => (
                   <div key={i} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/20 cursor-pointer">
                     <div className="flex items-center gap-3">
                       <FileText size={20} className="text-primary"/>
                       <span>{doc}</span>
                     </div>
                     <Badge variant="outline">v{i+1}.0</Badge>
                   </div>
                 ))}
               </CardContent>
             </Card>
             <Card>
               <CardHeader>
                 <CardTitle className="font-heading flex items-center gap-2"><FileImage size={18}/> 3D Visualizations</CardTitle>
               </CardHeader>
               <CardContent className="grid grid-cols-2 gap-4">
                 {[1,2,3,4].map((i) => (
                   <div key={i} className="aspect-square bg-gray-100 rounded-lg relative overflow-hidden group">
                     <img src={`https://source.unsplash.com/random/300x300?architecture&sig=${i}`} className="w-full h-full object-cover"/>
                     <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                       <span className="text-white font-bold">View</span>
                     </div>
                   </div>
                 ))}
               </CardContent>
             </Card>
           </div>
        </TabsContent>

        <TabsContent value="reports" className="mt-6">
           <div className="space-y-4">
             {[
               { title: "Soil Testing Report", date: "Jan 10, 2024", status: "Approved" },
               { title: "Foundation Structural Audit", date: "Feb 22, 2024", status: "Approved" },
               { title: "Concrete Mix Analysis - Slab 1", date: "Mar 15, 2024", status: "Pending Review" },
             ].map((report, i) => (
               <Card key={i}>
                 <CardContent className="p-4 flex items-center justify-between">
                   <div className="flex items-center gap-4">
                     <div className="w-10 h-10 bg-secondary rounded flex items-center justify-center text-primary">
                       <FileText size={20} />
                     </div>
                     <div>
                       <h4 className="font-bold">{report.title}</h4>
                       <p className="text-xs text-muted-foreground">Uploaded on {report.date}</p>
                     </div>
                   </div>
                   <Badge variant={report.status === 'Approved' ? 'default' : 'secondary'}>{report.status}</Badge>
                 </CardContent>
               </Card>
             ))}
           </div>
        </TabsContent>

        <TabsContent value="boq" className="mt-6">
           <Card>
             <CardHeader>
               <CardTitle className="font-heading">Bill of Quantities (BOQ)</CardTitle>
             </CardHeader>
             <CardContent>
               <div className="overflow-x-auto">
                 <table className="w-full text-sm text-left">
                   <thead className="bg-muted text-muted-foreground font-heading uppercase text-xs">
                     <tr>
                       <th className="px-6 py-4">Item</th>
                       <th className="px-6 py-4">Unit</th>
                       <th className="px-6 py-4">Est. Qty</th>
                       <th className="px-6 py-4">Used Qty</th>
                       <th className="px-6 py-4">Est. Rate</th>
                       <th className="px-6 py-4">Current Rate</th>
                       <th className="px-6 py-4">Variance</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y">
                     {projectBOQ.length > 0 ? projectBOQ.map((item) => {
                       const rateDiff = ((item.currentRate - item.estimatedRate) / item.estimatedRate) * 100;
                       return (
                         <tr key={item.id} className="hover:bg-muted/20">
                           <td className="px-6 py-4 font-medium">{item.item}</td>
                           <td className="px-6 py-4">{item.unit}</td>
                           <td className="px-6 py-4">{item.estimatedQty}</td>
                           <td className="px-6 py-4">{item.usedQty}</td>
                           <td className="px-6 py-4">₹{item.estimatedRate}</td>
                           <td className="px-6 py-4">₹{item.currentRate}</td>
                           <td className="px-6 py-4">
                              <span className={`flex items-center gap-1 font-bold ${rateDiff > 0 ? 'text-red-600' : 'text-green-600'}`}>
                                {rateDiff > 0 ? <TrendingUp size={14}/> : null} {rateDiff > 0 ? '+' : ''}{rateDiff.toFixed(1)}%
                              </span>
                           </td>
                         </tr>
                       );
                     }) : (
                       <tr>
                         <td colSpan={7} className="px-6 py-8 text-center text-muted-foreground italic">
                           No BOQ items added yet.
                         </td>
                       </tr>
                     )}
                   </tbody>
                 </table>
               </div>
             </CardContent>
           </Card>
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
                      {isPC && <th className="px-6 py-4">Action</th>}
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {projectMaterials.map((req) => (
                      <tr key={req.id} className="hover:bg-muted/20">
                        <td className="px-6 py-4 font-medium">{req.item}</td>
                        <td className="px-6 py-4">{req.quantity} {req.unit}</td>
                        <td className="px-6 py-4">{req.neededBy}</td>
                        <td className="px-6 py-4">
                          <Badge variant={req.status === 'Approved' ? 'default' : req.status === 'Pending' ? 'secondary' : 'outline'}>
                            {req.status}
                          </Badge>
                        </td>
                        <td className="px-6 py-4">{req.requestedBy}</td>
                        {isPC && req.status === 'Pending' && (
                          <td className="px-6 py-4 flex gap-2">
                            <Button size="sm" className="h-7 text-xs bg-green-600 hover:bg-green-700">Approve</Button>
                            <Button size="sm" variant="outline" className="h-7 text-xs text-red-600 border-red-200">Reject</Button>
                          </td>
                        )}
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
