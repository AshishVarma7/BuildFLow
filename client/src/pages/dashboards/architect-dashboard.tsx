import { PROJECTS } from "@/lib/mock-data";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, FileImage, Layers, Eye } from "lucide-react";
import { Link } from "wouter";

export default function ArchitectDashboard() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-heading font-bold">Design Studio</h1>
          <p className="text-muted-foreground">Manage architectural plans and design revisions.</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Upload size={16} className="mr-2" /> Upload New Design
        </Button>
      </div>

      {/* Projects Grid - Design Focused */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.map((project) => (
          <Link key={project.id} href={`/projects/${project.id}`}>
            <Card className="group cursor-pointer hover:shadow-lg transition-all duration-300 overflow-hidden">
              <div className="h-64 relative overflow-hidden bg-gray-100">
                 {/* Simulated Blueprint Overlay */}
                 <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/blueprint-grid.png')]"></div>
                 <img 
                    src={project.image} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                 />
                 <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-4 text-white backdrop-blur-sm">
                   <h3 className="font-heading text-xl font-bold">{project.name}</h3>
                   <p className="text-xs opacity-80">Client: {project.clientName}</p>
                 </div>
              </div>
              <CardContent className="p-4">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex -space-x-2">
                     {[1,2,3].map(i => (
                       <div key={i} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-bold text-gray-500">
                         v{i}
                       </div>
                     ))}
                  </div>
                  <span className="text-xs text-muted-foreground">Last revision: 2 days ago</span>
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                   <Button variant="outline" size="sm" className="w-full">
                     <Layers size={14} className="mr-2" /> Floor Plans
                   </Button>
                   <Button variant="secondary" size="sm" className="w-full">
                     <FileImage size={14} className="mr-2" /> 3D Renders
                   </Button>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
