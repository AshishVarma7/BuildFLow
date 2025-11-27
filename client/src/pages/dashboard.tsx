import { useAuth } from "@/lib/auth";
import { getDashboardStats, PROJECTS, DAILY_LOGS } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Activity, DollarSign, Clock, Briefcase, ArrowUpRight, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";

const STAT_ICONS: Record<string, any> = {
  Activity,
  DollarSign,
  Clock,
  Briefcase,
  Users: Briefcase,
  Package: Briefcase,
  AlertTriangle: Briefcase,
  CheckSquare: Briefcase,
  AlertCircle: Briefcase,
  Folder: Briefcase,
  TrendingUp: ArrowUpRight,
};

export default function Dashboard() {
  const { user } = useAuth();
  
  if (!user) return null;

  const stats = getDashboardStats(user.role);

  // Filter projects based on role (simplified logic)
  const myProjects = user.role === 'client' 
    ? PROJECTS.filter(p => p.clientName === user.name)
    : PROJECTS;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {user.name}</p>
        </div>
        <div className="text-right hidden md:block">
          <p className="text-sm font-medium text-foreground">{new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = STAT_ICONS[stat.icon] || Activity;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-l-4 border-l-primary shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                    <h3 className="text-3xl font-heading font-bold mt-2">{stat.value}</h3>
                  </div>
                  <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    <Icon size={24} />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area - Projects */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-heading font-bold">Active Projects</h2>
            <Link href="/projects" className="text-sm text-primary hover:underline">View All</Link>
          </div>

          <div className="space-y-4">
            {myProjects.map((project) => (
              <Link key={project.id} href={`/projects/${project.id}`}>
                <Card className="overflow-hidden group cursor-pointer border hover:border-primary/50 transition-colors mb-4">
                  <div className="flex flex-col md:flex-row">
                    <div className="w-full md:w-48 h-32 bg-gray-200 relative">
                      <img src={project.image} alt={project.name} className="w-full h-full object-cover" />
                      <div className="absolute top-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded uppercase font-bold tracking-wider">
                        {project.status}
                      </div>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-heading text-lg font-bold group-hover:text-primary transition-colors">{project.name}</h3>
                          <p className="text-sm text-muted-foreground">{project.location}</p>
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-medium text-muted-foreground">Budget</span>
                          <p className="font-mono font-bold">${(project.budget / 1000).toFixed(0)}k</p>
                        </div>
                      </div>
                      
                      <div className="mt-4">
                        <div className="flex justify-between text-xs mb-1">
                          <span>Progress</span>
                          <span className="font-bold">{project.progress}%</span>
                        </div>
                        <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-accent" 
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Sidebar - Recent Activity / Logs */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-heading font-bold">Recent Activity</h2>
          </div>

          <Card>
            <CardContent className="p-0">
              <div className="divide-y">
                {DAILY_LOGS.map((log) => (
                  <div key={log.id} className="p-4 hover:bg-muted/20 transition-colors">
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-xs font-bold text-primary px-2 py-0.5 bg-primary/10 rounded-full">
                        Daily Log
                      </span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar size={10} /> {log.date}
                      </span>
                    </div>
                    <p className="text-sm font-medium mt-2 line-clamp-2">{log.notes}</p>
                    <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
                      <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center font-bold text-[10px]">
                        {log.author.charAt(0)}
                      </div>
                      <span>{log.author}</span>
                    </div>
                  </div>
                ))}
                <div className="p-4 text-center">
                  <Button variant="ghost" size="sm" className="w-full text-muted-foreground">View All Activity</Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {user.role === 'client' && (
            <Card className="bg-primary text-primary-foreground border-none">
              <CardHeader>
                <CardTitle className="font-heading">Quick Action</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm opacity-90 mb-4">Need to make a change to the design?</p>
                <Button variant="secondary" className="w-full font-bold text-primary">Raise Change Request</Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
