import { PROJECTS, INVOICES } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DollarSign, FileText, TrendingUp, ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";

export default function AccountantDashboard() {
  const totalBudget = PROJECTS.reduce((acc, p) => acc + p.budget, 0);
  const totalSpent = PROJECTS.reduce((acc, p) => acc + p.spent, 0);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold text-foreground">Financial Overview</h1>
          <p className="text-muted-foreground">Track project expenses, invoices, and budgets.</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
           <FileText size={16} className="mr-2" /> Generate Report
        </Button>
      </div>

      {/* Financial Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-sidebar text-sidebar-foreground border-none">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium opacity-70 uppercase">Total Budget</p>
                <h3 className="text-3xl font-bold mt-2">₹{(totalBudget / 10000000).toFixed(2)} Cr</h3>
              </div>
              <div className="p-2 bg-white/10 rounded-lg">
                <DollarSign size={24} />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
           <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-muted-foreground uppercase">Total Expenses</p>
                <h3 className="text-3xl font-bold mt-2">₹{(totalSpent / 100000).toFixed(2)} L</h3>
              </div>
              <div className="p-2 bg-red-100 text-red-600 rounded-lg">
                <ArrowDownRight size={24} />
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">45% of allocated budget utilized</p>
           </CardContent>
        </Card>
        <Card>
           <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-muted-foreground uppercase">Pending Invoices</p>
                <h3 className="text-3xl font-bold mt-2">₹1.65 L</h3>
              </div>
              <div className="p-2 bg-orange-100 text-orange-600 rounded-lg">
                <FileText size={24} />
              </div>
            </div>
            <p className="text-xs text-orange-600 font-medium mt-2">3 Invoices Due</p>
           </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Project Financials Table */}
        <Card className="h-full">
          <CardHeader>
            <CardTitle className="font-heading">Project Budgets</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {PROJECTS.map((project) => (
                <div key={project.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/20 cursor-pointer" onClick={() => window.location.href=`/projects/${project.id}`}>
                   <div className="flex-1">
                     <h4 className="font-bold text-sm">{project.name}</h4>
                     <div className="h-2 w-full bg-secondary rounded-full overflow-hidden mt-2 max-w-xs">
                        <div 
                          className="h-full bg-primary" 
                          style={{ width: `${(project.spent / project.budget) * 100}%` }} 
                        />
                     </div>
                   </div>
                   <div className="text-right pl-4">
                     <p className="font-mono font-bold text-sm">₹{(project.spent / 100000).toFixed(1)}L</p>
                     <p className="text-xs text-muted-foreground">of ₹{(project.budget / 100000).toFixed(0)}L</p>
                   </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Invoices */}
        <Card className="h-full">
          <CardHeader>
            <CardTitle className="font-heading">Recent Invoices</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="space-y-4">
               {INVOICES.map((inv) => (
                 <div key={inv.id} className="flex justify-between items-center p-4 border rounded-lg">
                    <div>
                      <p className="font-bold text-sm">{inv.vendorName}</p>
                      <p className="text-xs text-muted-foreground">Date: {inv.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">₹{inv.amount.toLocaleString()}</p>
                      <span className={`text-[10px] px-2 py-0.5 rounded uppercase font-bold ${
                        inv.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                      }`}>{inv.status}</span>
                    </div>
                 </div>
               ))}
             </div>
             <Button variant="outline" className="w-full mt-6">View All Invoices</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
