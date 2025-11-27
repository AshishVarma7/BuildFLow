import { useAuth } from "@/lib/auth";
import { PROJECTS, NOTIFICATIONS } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Bell, FileText, ArrowUpRight, AlertCircle } from "lucide-react";
import { Link } from "wouter";

export default function ClientDashboard() {
  const { user } = useAuth();
  const myProject = PROJECTS.find(p => p.clientName === user?.name) || PROJECTS[0];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold text-foreground">My Dream Home</h1>
          <p className="text-muted-foreground">Track the progress of your construction.</p>
        </div>
        <div className="text-right hidden md:block">
          <p className="text-sm font-medium text-foreground">
            {new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-l-4 border-l-primary">
          <CardContent className="p-6">
            <p className="text-sm font-medium text-muted-foreground uppercase">Current Phase</p>
            <h3 className="text-2xl font-heading font-bold mt-1">{myProject.status}</h3>
            <p className="text-xs text-primary mt-2 font-medium">On Track</p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-accent">
          <CardContent className="p-6">
            <p className="text-sm font-medium text-muted-foreground uppercase">Financials</p>
            <h3 className="text-2xl font-heading font-bold mt-1">₹{(myProject.spent / 100000).toFixed(1)}L Used</h3>
            <p className="text-xs text-muted-foreground mt-2">of ₹{(myProject.budget / 100000).toFixed(1)}L Budget</p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-green-600">
          <CardContent className="p-6">
            <p className="text-sm font-medium text-muted-foreground uppercase">Next Milestone</p>
            <h3 className="text-2xl font-heading font-bold mt-1">Roof Casting</h3>
            <p className="text-xs text-muted-foreground mt-2">Due in 12 Days</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Main Project Card */}
          <Card className="overflow-hidden">
            <div className="h-64 relative">
              <img src={myProject.image} alt="Project" className="w-full h-full object-cover" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-20">
                <h2 className="text-white font-heading text-2xl font-bold">{myProject.name}</h2>
                <p className="text-white/80 text-sm">{myProject.location}</p>
              </div>
            </div>
            <CardContent className="p-6">
              <div className="mb-6">
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium">Total Progress</span>
                  <span className="font-bold">{myProject.progress}%</span>
                </div>
                <div className="h-3 w-full bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-primary transition-all duration-1000" style={{ width: `${myProject.progress}%` }} />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <Button className="w-full" variant="outline" asChild>
                   <Link href={`/projects/${myProject.id}`}>View Full Details</Link>
                </Button>
                <Button className="w-full bg-primary hover:bg-primary/90">
                   Raise Change Request
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Latest Images */}
          <div className="space-y-4">
            <h3 className="font-heading text-lg font-bold">Latest Site Photos</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
               {[1,2,3].map((i) => (
                 <div key={i} className="aspect-video bg-gray-200 rounded-lg overflow-hidden relative group cursor-pointer">
                   <img 
                     src={`https://source.unsplash.com/random/400x300?construction&sig=${i}`} 
                     className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                     onError={(e) => e.currentTarget.src = "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=400"}
                   />
                   <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                     <ArrowUpRight className="text-white opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all" />
                   </div>
                 </div>
               ))}
            </div>
          </div>
        </div>

        {/* Notifications & Actions */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-heading text-lg flex items-center gap-2">
                <Bell size={18} /> Notifications
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {NOTIFICATIONS.map((notif) => (
                  <div key={notif.id} className="p-4 hover:bg-muted/20 transition-colors flex gap-3">
                    <div className={`w-2 h-2 mt-2 rounded-full flex-shrink-0 ${notif.unread ? 'bg-accent' : 'bg-gray-300'}`} />
                    <div>
                      <p className="text-sm font-medium">{notif.title}</p>
                      <p className="text-xs text-muted-foreground">{notif.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-muted/30 border-dashed">
            <CardHeader>
               <CardTitle className="font-heading text-lg flex items-center gap-2">
                 <FileText size={18} /> Recent Documents
               </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
               {['Invoice_May.pdf', 'Design_Rev2.pdf', 'Site_Report.pdf'].map((doc, i) => (
                 <div key={i} className="flex items-center gap-2 p-2 bg-background rounded border text-sm hover:border-primary cursor-pointer transition-colors">
                   <FileText size={14} className="text-muted-foreground" />
                   <span>{doc}</span>
                 </div>
               ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
