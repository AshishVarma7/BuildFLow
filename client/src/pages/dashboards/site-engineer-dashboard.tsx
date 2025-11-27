import { useAuth } from "@/lib/auth";
import { PROJECTS, DAILY_LOGS } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Calendar, Clock, Sun, Cloud, CloudRain } from "lucide-react";
import { Link } from "wouter";

export default function SiteEngineerDashboard() {
  const { user } = useAuth();
  const project = PROJECTS[0];

  const getWeatherIcon = (weather: string) => {
    switch(weather) {
      case 'Sunny': return <Sun size={16} className="text-yellow-500" />;
      case 'Rainy': return <CloudRain size={16} className="text-blue-500" />;
      default: return <Cloud size={16} className="text-gray-400" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Dashboard Card with Project Info and Daily Logs */}
      <Card className="border-l-4 border-l-primary">
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-heading font-bold text-foreground">{project.name}</h1>
              <div className="flex items-center gap-2 text-muted-foreground mt-2">
                <Calendar size={16} />
                <span>{project.location}</span>
                <span className="mx-2">•</span>
                <span className="font-medium text-foreground">{project.progress}% Complete</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" asChild>
                <Link href="/materials/new"><Plus size={16} className="mr-2"/> Material Request</Link>
              </Button>
              <Button className="bg-primary hover:bg-primary/90" asChild>
                <Link href="/daily-logs/new"><Plus size={16} className="mr-2"/> Add Log</Link>
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4 pb-4 border-b">
              <Clock size={18} className="text-primary" />
              <h3 className="font-heading font-bold text-foreground">Daily Site Logs</h3>
            </div>
            {DAILY_LOGS.filter(log => log.projectId === project.id).map((log) => (
              <div key={log.id} className="border rounded-lg p-4 hover:bg-muted/30 transition-colors">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <Calendar size={16} className="text-primary" />
                    <span className="text-sm font-bold">{log.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {getWeatherIcon(log.weather)}
                    <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded font-medium">{log.weather}</span>
                  </div>
                </div>
                <p className="text-sm text-foreground mb-3">{log.notes}</p>
                
                {log.images.length > 0 && (
                  <div className="flex gap-2 mt-3">
                    {log.images.map((img, i) => (
                      <img key={i} src={img} alt={`log-${i}`} className="w-20 h-20 object-cover rounded-md border border-border hover:border-primary transition-colors" />
                    ))}
                  </div>
                )}
                
                <div className="mt-3 text-right">
                  <p className="text-xs text-muted-foreground">Progress: <span className="font-bold text-primary">{log.progressUpdate}%</span></p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
