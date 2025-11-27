import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Phone, Mail, UserPlus } from "lucide-react";
import { MOCK_USERS } from "@/lib/auth";

export default function TeamPage() {
  const team = Object.values(MOCK_USERS).filter(u => u.role !== 'admin' && u.role !== 'client' && u.role !== 'vendor');

  return (
    <div className="space-y-8">
       <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-heading font-bold">Team & Workforce</h1>
          <p className="text-muted-foreground">Manage internal team members and site staff.</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <UserPlus size={16} className="mr-2" /> Add Member
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {team.map((member) => (
          <Card key={member.id}>
            <CardContent className="p-6 flex items-start gap-4">
              <Avatar className="w-12 h-12">
                <AvatarImage src={member.avatar} />
                <AvatarFallback className="bg-primary/10 text-primary font-bold">
                  {member.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="font-bold text-lg">{member.name}</h3>
                <p className="text-xs text-muted-foreground uppercase mb-4">{member.role.replace('_', ' ')}</p>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail size={14} /> {member.email}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone size={14} /> +1 234 567 890
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                  <Button size="sm" variant="outline" className="w-full">Profile</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
