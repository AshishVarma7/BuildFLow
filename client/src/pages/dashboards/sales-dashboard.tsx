import { useAuth } from "@/lib/auth";
import { LEADS, PROJECTS } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Mail, Calendar, ArrowRight, Plus } from "lucide-react";
import { Link } from "wouter";

export default function SalesDashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold text-foreground">Sales Pipeline</h1>
          <p className="text-muted-foreground">Manage leads and conversions.</p>
        </div>
        <Button className="bg-accent hover:bg-accent/90 text-white">
          <Plus size={16} className="mr-2" /> Add New Lead
        </Button>
      </div>

      {/* Pipeline Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {['New Leads', 'Contacted', 'Meeting Scheduled', 'Converted'].map((status, i) => (
          <Card key={i} className={`${i === 0 ? 'border-accent/50 bg-accent/5' : ''}`}>
            <CardContent className="p-4 text-center">
               <h3 className="text-3xl font-heading font-bold">{LEADS.filter(l => l.status.includes(status.split(' ')[0])).length + (i * 2)}</h3>
               <p className="text-xs text-muted-foreground uppercase mt-1">{status}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Leads List */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-heading">Recent Leads</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {LEADS.map((lead) => (
                  <div key={lead.id} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-muted/20 transition-colors">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-sm">{lead.name}</h4>
                        <span className="text-[10px] bg-secondary px-2 py-0.5 rounded uppercase">{lead.status}</span>
                      </div>
                      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><Phone size={12}/> {lead.phone}</span>
                        <span className="flex items-center gap-1"><Mail size={12}/> {lead.email}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                       <div className="text-right mr-2">
                         <p className="text-xs text-muted-foreground">Budget</p>
                         <p className="font-bold text-sm">{lead.budget}</p>
                       </div>
                       <Button size="sm" variant="outline">Details</Button>
                       <Button size="sm" className="bg-green-600 hover:bg-green-700">Call</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tasks / Followups */}
        <div className="space-y-6">
           <Card>
             <CardHeader>
               <CardTitle className="font-heading">Follow-ups</CardTitle>
             </CardHeader>
             <CardContent>
               <div className="space-y-4">
                 {[1,2,3].map((i) => (
                   <div key={i} className="flex gap-3 items-start border-l-2 border-accent pl-3 py-1">
                     <div className="text-xs font-bold text-muted-foreground pt-1">10:00 AM</div>
                     <div>
                       <p className="text-sm font-medium">Call Mr. Sharma</p>
                       <p className="text-xs text-muted-foreground">Discuss floor plan requirements</p>
                     </div>
                   </div>
                 ))}
               </div>
             </CardContent>
           </Card>
        </div>
      </div>
    </div>
  );
}
