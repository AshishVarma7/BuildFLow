import { LEADS } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Phone, Mail, MoreHorizontal } from "lucide-react";

export default function LeadsPage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-heading font-bold">Leads Management</h1>
          <p className="text-muted-foreground">Track and convert potential clients.</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">Add New Lead</Button>
      </div>

      <div className="flex gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
           <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
           <Input className="pl-10" placeholder="Search leads by name or phone..." />
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-heading">All Leads</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y">
            {LEADS.map((lead) => (
              <div key={lead.id} className="p-4 flex flex-col md:flex-row items-center justify-between gap-4 hover:bg-muted/20 transition-colors">
                <div className="flex-1">
                   <div className="flex items-center gap-3">
                     <h3 className="font-bold text-base">{lead.name}</h3>
                     <span className={`text-xs px-2 py-0.5 rounded uppercase font-bold ${
                       lead.status === 'New' ? 'bg-blue-100 text-blue-700' :
                       lead.status === 'Contacted' ? 'bg-orange-100 text-orange-700' :
                       'bg-green-100 text-green-700'
                     }`}>{lead.status}</span>
                   </div>
                   <p className="text-sm text-muted-foreground mt-1">{lead.notes}</p>
                   <div className="flex gap-4 mt-2 text-xs text-muted-foreground">
                     <span className="flex items-center gap-1"><Phone size={12}/> {lead.phone}</span>
                     <span className="flex items-center gap-1"><Mail size={12}/> {lead.email}</span>
                   </div>
                </div>
                <div className="flex items-center gap-4 min-w-[200px] justify-end">
                   <div className="text-right">
                     <p className="text-xs text-muted-foreground uppercase">Est. Budget</p>
                     <p className="font-bold">{lead.budget}</p>
                   </div>
                   <Button variant="ghost" size="icon">
                     <MoreHorizontal size={18} />
                   </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
