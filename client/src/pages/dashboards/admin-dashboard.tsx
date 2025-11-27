import { PROJECTS } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { Users, Folder, DollarSign, Activity } from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-heading font-bold">Administration</h1>
          <p className="text-muted-foreground">System overview and project monitoring.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-primary/10 text-primary rounded-lg"><Folder size={24}/></div>
            <div>
              <p className="text-sm text-muted-foreground">Projects</p>
              <h3 className="text-2xl font-bold">{PROJECTS.length}</h3>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-green-100 text-green-600 rounded-lg"><DollarSign size={24}/></div>
            <div>
              <p className="text-sm text-muted-foreground">Revenue</p>
              <h3 className="text-2xl font-bold">₹12.5 Cr</h3>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-lg"><Users size={24}/></div>
            <div>
              <p className="text-sm text-muted-foreground">Users</p>
              <h3 className="text-2xl font-bold">42</h3>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-purple-100 text-purple-600 rounded-lg"><Activity size={24}/></div>
            <div>
              <p className="text-sm text-muted-foreground">System Health</p>
              <h3 className="text-2xl font-bold">98%</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-heading">All Projects Overview</CardTitle>
        </CardHeader>
        <CardContent>
           <div className="overflow-x-auto">
             <table className="w-full text-sm text-left">
               <thead className="text-xs text-muted-foreground uppercase bg-secondary/50">
                 <tr>
                   <th className="px-6 py-3">Project Name</th>
                   <th className="px-6 py-3">Client</th>
                   <th className="px-6 py-3">Location</th>
                   <th className="px-6 py-3">Status</th>
                   <th className="px-6 py-3">Progress</th>
                   <th className="px-6 py-3">Budget</th>
                   <th className="px-6 py-3">Action</th>
                 </tr>
               </thead>
               <tbody className="divide-y">
                 {PROJECTS.map((p) => (
                   <tr key={p.id} className="hover:bg-muted/20">
                     <td className="px-6 py-4 font-medium">{p.name}</td>
                     <td className="px-6 py-4">{p.clientName}</td>
                     <td className="px-6 py-4">{p.location}</td>
                     <td className="px-6 py-4">
                       <span className={`px-2 py-1 rounded text-xs font-bold ${
                         p.status === 'Construction' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'
                       }`}>{p.status}</span>
                     </td>
                     <td className="px-6 py-4">{p.progress}%</td>
                     <td className="px-6 py-4">₹{(p.budget/10000000).toFixed(2)} Cr</td>
                     <td className="px-6 py-4">
                       <Link href={`/projects/${p.id}`} className="text-primary hover:underline">View</Link>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
        </CardContent>
      </Card>
    </div>
  );
}
