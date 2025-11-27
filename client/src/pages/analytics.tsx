import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PROJECTS, BOQ_DATA } from "@/lib/mock-data";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from 'recharts';
import { ArrowUpRight, ArrowDownRight, TrendingUp, AlertTriangle } from "lucide-react";

export default function AnalyticsPage() {
  // Mock chart data
  const costData = [
    { month: 'Jan', planned: 2000000, actual: 1800000 },
    { month: 'Feb', planned: 3500000, actual: 3600000 },
    { month: 'Mar', planned: 4500000, actual: 4800000 },
    { month: 'Apr', planned: 6000000, actual: 6200000 },
    { month: 'May', planned: 7500000, actual: 8000000 },
  ];

  const materialTrends = [
    { month: 'Jan', cement: 380, steel: 60000 },
    { month: 'Feb', cement: 385, steel: 61000 },
    { month: 'Mar', cement: 400, steel: 63000 },
    { month: 'Apr', cement: 395, steel: 62500 },
    { month: 'May', cement: 410, steel: 62000 },
  ];

  const totalBudget = PROJECTS.reduce((acc, p) => acc + p.budget, 0);
  const totalSpent = PROJECTS.reduce((acc, p) => acc + p.spent, 0);
  const variance = ((totalSpent - (totalBudget * 0.45)) / (totalBudget * 0.45)) * 100; // Assuming 45% progress avg

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold text-foreground">Project Analytics</h1>
          <p className="text-muted-foreground">Deep dive into costs, material rates, and consumption.</p>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <p className="text-sm font-medium text-muted-foreground uppercase">Total Budget</p>
            <h3 className="text-2xl font-bold mt-2">₹{(totalBudget / 10000000).toFixed(2)} Cr</h3>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm font-medium text-muted-foreground uppercase">Actual Spent</p>
            <h3 className="text-2xl font-bold mt-2">₹{(totalSpent / 100000).toFixed(2)} L</h3>
            <div className="flex items-center gap-1 mt-2 text-sm">
               {variance > 0 ? (
                 <span className="text-red-600 flex items-center"><ArrowUpRight size={14} /> {variance.toFixed(1)}%</span>
               ) : (
                 <span className="text-green-600 flex items-center"><ArrowDownRight size={14} /> {Math.abs(variance).toFixed(1)}%</span>
               )}
               <span className="text-muted-foreground">vs Planned</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm font-medium text-muted-foreground uppercase">Material Inflation</p>
            <h3 className="text-2xl font-bold mt-2 text-orange-600">+5.8%</h3>
            <p className="text-xs text-muted-foreground mt-2">Avg. Rate Increase</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm font-medium text-muted-foreground uppercase">Efficiency Score</p>
            <h3 className="text-2xl font-bold mt-2 text-green-600">92/100</h3>
            <p className="text-xs text-muted-foreground mt-2">Based on BOQ adherence</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Cost Tracking Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="font-heading flex items-center gap-2">
              <TrendingUp size={20} /> Cost S-Curve (Planned vs Actual)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={costData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" tickFormatter={(value) => `₹${value/100000}L`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
                    formatter={(value: number) => [`₹${(value/100000).toFixed(1)}L`, '']}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="planned" stroke="hsl(var(--primary))" strokeWidth={2} name="Planned Cost" />
                  <Line type="monotone" dataKey="actual" stroke="hsl(var(--accent))" strokeWidth={2} name="Actual Cost" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Material Rate Fluctuation */}
        <Card>
          <CardHeader>
            <CardTitle className="font-heading flex items-center gap-2">
              <AlertTriangle size={20} /> Material Rate Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={materialTrends}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                  <YAxis yAxisId="left" stroke="hsl(var(--muted-foreground))" label={{ value: 'Cement (₹/Bag)', angle: -90, position: 'insideLeft' }} />
                  <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--muted-foreground))" label={{ value: 'Steel (₹/MT)', angle: 90, position: 'insideRight' }} />
                  <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }} />
                  <Legend />
                  <Line yAxisId="left" type="monotone" dataKey="cement" stroke="#f97316" strokeWidth={2} name="Cement Rate" />
                  <Line yAxisId="right" type="monotone" dataKey="steel" stroke="#3b82f6" strokeWidth={2} name="Steel Rate" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* BOQ Variance Table */}
      <Card>
        <CardHeader>
          <CardTitle className="font-heading">Top BOQ Variances</CardTitle>
        </CardHeader>
        <CardContent>
           <div className="overflow-x-auto">
             <table className="w-full text-sm text-left">
               <thead className="bg-muted text-muted-foreground font-heading uppercase text-xs">
                 <tr>
                   <th className="px-6 py-4">Item</th>
                   <th className="px-6 py-4">Est. Rate</th>
                   <th className="px-6 py-4">Current Rate</th>
                   <th className="px-6 py-4">Diff (%)</th>
                   <th className="px-6 py-4">Est. Qty</th>
                   <th className="px-6 py-4">Used Qty</th>
                   <th className="px-6 py-4">Status</th>
                 </tr>
               </thead>
               <tbody className="divide-y">
                 {BOQ_DATA.map((item) => {
                   const rateDiff = ((item.currentRate - item.estimatedRate) / item.estimatedRate) * 100;
                   return (
                     <tr key={item.id} className="hover:bg-muted/20">
                       <td className="px-6 py-4 font-medium">{item.item}</td>
                       <td className="px-6 py-4">₹{item.estimatedRate}</td>
                       <td className="px-6 py-4">₹{item.currentRate}</td>
                       <td className="px-6 py-4">
                         <span className={rateDiff > 0 ? "text-red-600" : "text-green-600"}>
                           {rateDiff > 0 ? "+" : ""}{rateDiff.toFixed(1)}%
                         </span>
                       </td>
                       <td className="px-6 py-4">{item.estimatedQty} {item.unit}</td>
                       <td className="px-6 py-4">{item.usedQty} {item.unit}</td>
                       <td className="px-6 py-4">
                         <span className={`px-2 py-1 rounded text-xs font-bold ${
                           rateDiff > 10 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                         }`}>
                           {rateDiff > 10 ? 'Critical' : 'Normal'}
                         </span>
                       </td>
                     </tr>
                   );
                 })}
               </tbody>
             </table>
           </div>
        </CardContent>
      </Card>
    </div>
  );
}
