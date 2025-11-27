import { PROJECTS } from "@/lib/mock-data";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, AlertTriangle, CheckCircle, Upload } from "lucide-react";
import { Link } from "wouter";

export default function StructuralEngineerDashboard() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-heading font-bold">Structural Analysis</h1>
          <p className="text-muted-foreground">Site reports, soil testing, and stability checks.</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Upload size={16} className="mr-2" /> Upload Report
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.map((project) => (
          <Link key={project.id} href={`/projects/${project.id}`}>
            <Card className="group cursor-pointer hover:shadow-lg transition-all hover:border-primary/50">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                   <div>
                     <h3 className="font-heading text-xl font-bold">{project.name}</h3>
                     <p className="text-sm text-muted-foreground">{project.location}</p>
                   </div>
                   <div className={`p-2 rounded-full ${
                     project.status === 'Construction' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'
                   }`}>
                     {project.status === 'Construction' ? <AlertTriangle size={20} /> : <CheckCircle size={20} />}
                   </div>
                </div>
                
                <div className="space-y-3">
                   <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <FileText size={18} className="text-primary" />
                        <span className="text-sm font-medium">Soil Report</span>
                      </div>
                      <span className="text-xs text-green-600 font-bold bg-green-100 px-2 py-0.5 rounded">Verified</span>
                   </div>
                   <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <FileText size={18} className="text-primary" />
                        <span className="text-sm font-medium">Structural Audit</span>
                      </div>
                      <span className="text-xs text-orange-600 font-bold bg-orange-100 px-2 py-0.5 rounded">Pending</span>
                   </div>
                </div>

                <Button className="w-full mt-4" variant="outline">View All Reports</Button>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
