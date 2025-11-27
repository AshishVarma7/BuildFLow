import { useAuth } from "@/lib/auth";
import { PROJECTS, DAILY_LOGS, MATERIAL_REQUESTS } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckSquare, Clock, AlertTriangle, Plus, Calendar, ChevronRight } from "lucide-react";
import { Link } from "wouter";

export default function SiteEngineerDashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold text-foreground">Site Operations</h1>
          <p className="text-muted-foreground">Manage daily logs, materials, and workforce.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
             <Link href="/materials/new"><Plus size={16} className="mr-2"/> Request Material</Link>
          </Button>
          <Button className="bg-primary hover:bg-primary/90" asChild>
             <Link href="/daily-logs/new"><Plus size={16} className="mr-2"/> Daily Log</Link>
          </Button>
        </div>
      </div>

      {/* Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-primary to-blue-800 text-white border-none shadow-lg">
          <CardContent className="p-6">
             <div className="flex justify-between items-start">
               <div>
                 <p className="opacity-80 text-sm uppercase font-bold">Pending Tasks</p>
                 <h3 className="text-4xl font-heading font-bold mt-2">8</h3>
               </div>
               <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                 <CheckSquare size={24} />
               </div>
             </div>
             <div className="mt-6 text-sm opacity-90">
               3 High Priority
             </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
             <div className="flex justify-between items-start">
               <div>
                 <p className="text-muted-foreground text-sm uppercase font-bold">Material Requests</p>
                 <h3 className="text-4xl font-heading font-bold mt-2">{MATERIAL_REQUESTS.filter(r => r.status === 'Pending').length}</h3>
               </div>
               <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center text-foreground">
                 <Clock size={24} />
               </div>
             </div>
             <div className="mt-6 text-sm text-muted-foreground">
               Waiting for approval
             </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
             <div className="flex justify-between items-start">
               <div>
                 <p className="text-muted-foreground text-sm uppercase font-bold">Site Issues</p>
                 <h3 className="text-4xl font-heading font-bold mt-2">2</h3>
               </div>
               <div className="w-10 h-10 bg-red-100 text-red-600 rounded-lg flex items-center justify-center">
                 <AlertTriangle size={24} />
               </div>
             </div>
             <div className="mt-6 text-sm text-red-600 font-medium">
               Needs attention
             </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Today's Schedule */}
        <Card>
          <CardHeader>
            <CardTitle className="font-heading">Today's Schedule</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { time: "09:00 AM", task: "Site Inspection - Block A", status: "Done" },
                { time: "11:00 AM", task: "Material Delivery Check", status: "Pending" },
                { time: "02:00 PM", task: "Contractor Meeting", status: "Pending" },
                { time: "04:30 PM", task: "Daily Log Update", status: "Pending" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                  <span className="text-sm font-mono text-muted-foreground w-20">{item.time}</span>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{item.task}</p>
                  </div>
                  <div className={`w-2 h-2 rounded-full ${item.status === 'Done' ? 'bg-green-500' : 'bg-gray-300'}`} />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Logs */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="font-heading">Recent Logs</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/projects/p1">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {DAILY_LOGS.slice(0, 3).map((log) => (
                <div key={log.id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                       <Calendar size={14} className="text-primary" />
                       <span className="text-sm font-bold">{log.date}</span>
                    </div>
                    <span className="text-xs bg-secondary px-2 py-1 rounded">{log.weather}</span>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">{log.notes}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
