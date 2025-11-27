import { ATTENDANCE } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { UserCheck, UserX, Clock } from "lucide-react";

export default function AttendancePage() {
  const presentCount = ATTENDANCE.filter(a => a.status === 'Present').length;
  const totalCount = ATTENDANCE.length;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-heading font-bold">Site Attendance</h1>
          <p className="text-muted-foreground">Track active workforce on site today.</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-muted-foreground">Date</p>
          <p className="font-bold">{new Date().toLocaleDateString()}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-6 flex items-center gap-4">
             <div className="p-3 bg-green-200 text-green-700 rounded-lg"><UserCheck size={24} /></div>
             <div>
               <h3 className="text-2xl font-bold text-green-800">{presentCount}</h3>
               <p className="text-sm text-green-700 font-medium">Present Today</p>
             </div>
          </CardContent>
        </Card>
        <Card className="bg-red-50 border-red-200">
          <CardContent className="p-6 flex items-center gap-4">
             <div className="p-3 bg-red-200 text-red-700 rounded-lg"><UserX size={24} /></div>
             <div>
               <h3 className="text-2xl font-bold text-red-800">{totalCount - presentCount}</h3>
               <p className="text-sm text-red-700 font-medium">Absent</p>
             </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
             <div className="p-3 bg-secondary text-primary rounded-lg"><Clock size={24} /></div>
             <div>
               <h3 className="text-2xl font-bold">08:15 AM</h3>
               <p className="text-sm text-muted-foreground">Avg Check-in</p>
             </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-heading">Daily Register</CardTitle>
        </CardHeader>
        <CardContent>
           <div className="space-y-4">
             {ATTENDANCE.map((worker) => (
               <div key={worker.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/20">
                 <div className="flex items-center gap-4">
                   <Avatar>
                     <AvatarFallback className="bg-primary/10 text-primary font-bold">{worker.name.charAt(0)}</AvatarFallback>
                   </Avatar>
                   <div>
                     <h4 className="font-bold text-sm">{worker.name}</h4>
                     <p className="text-xs text-muted-foreground">{worker.role}</p>
                   </div>
                 </div>
                 <div className="flex items-center gap-8">
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground uppercase">Check In</p>
                      <p className="font-mono text-sm font-medium">{worker.checkIn}</p>
                    </div>
                    <Badge variant={worker.status === 'Present' ? 'default' : 'destructive'} className="w-20 justify-center">
                      {worker.status}
                    </Badge>
                 </div>
               </div>
             ))}
           </div>
        </CardContent>
      </Card>
    </div>
  );
}
