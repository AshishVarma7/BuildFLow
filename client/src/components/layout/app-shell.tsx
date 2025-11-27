import { Link, useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import { 
  LayoutDashboard, 
  FolderKanban, 
  FileText, 
  ClipboardList, 
  Truck, 
  Users, 
  Settings, 
  LogOut, 
  Menu,
  HardHat,
  Building2,
  Phone,
  Box,
  CheckSquare,
  Layers,
  File,
  TrendingUp
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { useState } from "react";

const NAV_ITEMS = {
  client: [
    { icon: LayoutDashboard, label: "Overview", href: "/dashboard" },
    { icon: Building2, label: "My Project", href: "/projects/p1" },
    { icon: FileText, label: "Documents", href: "/documents" },
  ],
  site_engineer: [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" }, 
    { icon: ClipboardList, label: "Daily Logs", href: "/daily-logs" },
    { icon: Truck, label: "Material Requests", href: "/materials/new" },
    { icon: Users, label: "Attendance", href: "/attendance" },
  ],
  project_coordinator: [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
    { icon: TrendingUp, label: "Analytics", href: "/analytics" },
    { icon: Box, label: "Procurement", href: "/procurement" }, 
    { icon: Users, label: "Team & Vendors", href: "/team" },
  ],
  sales_manager: [
    { icon: LayoutDashboard, label: "Sales Dashboard", href: "/dashboard" },
    { icon: Phone, label: "Leads", href: "/leads" },
    { icon: FolderKanban, label: "Projects", href: "/projects" },
  ],
  sales_person: [
    { icon: LayoutDashboard, label: "Sales Dashboard", href: "/dashboard" },
    { icon: Phone, label: "My Leads", href: "/leads" },
  ],
  architect: [
    { icon: LayoutDashboard, label: "Studio", href: "/dashboard" },
    { icon: Layers, label: "Designs", href: "/dashboard" },
  ],
  structural_engineer: [
    { icon: LayoutDashboard, label: "Analysis", href: "/dashboard" },
    { icon: FileText, label: "Reports", href: "/dashboard" },
  ],
  accountant: [
    { icon: LayoutDashboard, label: "Financials", href: "/dashboard" },
    { icon: FileText, label: "Invoices", href: "/dashboard" },
    { icon: File, label: "Documents", href: "/documents" },
  ],
  admin: [
    { icon: LayoutDashboard, label: "Admin Panel", href: "/dashboard" },
    { icon: FolderKanban, label: "All Projects", href: "/dashboard" },
    { icon: Users, label: "User Management", href: "/team" },
  ],
  vendor: [
    { icon: LayoutDashboard, label: "Orders", href: "/dashboard" },
    { icon: Truck, label: "Deliveries", href: "/dashboard" },
  ],
  // Fallback for others
  default: [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
    { icon: FolderKanban, label: "Projects", href: "/projects" },
    { icon: Settings, label: "Settings", href: "/settings" },
  ]
};

export default function AppShell({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const [location] = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  if (!user) return <>{children}</>;

  const role = user.role as keyof typeof NAV_ITEMS;
  const navItems = NAV_ITEMS[role] || NAV_ITEMS.default;

  const NavContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b border-sidebar-border flex items-center gap-3">
        <div className="w-8 h-8 bg-sidebar-primary rounded flex items-center justify-center text-sidebar-primary-foreground">
          <HardHat size={20} />
        </div>
        <h1 className="font-heading text-xl font-bold tracking-wide text-sidebar-foreground">
          BUILDFLOW
        </h1>
      </div>

      <div className="flex-1 py-4 sm:py-6 px-3 sm:px-4 space-y-1">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            <div 
              className={cn(
                "flex items-center gap-3 px-3 sm:px-4 py-2 sm:py-3 rounded-md transition-colors cursor-pointer font-medium text-xs sm:text-sm min-h-10 touch-target",
                location === item.href 
                  ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-md" 
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
            >
              <item.icon size={18} className="flex-shrink-0" />
              <span className="truncate">{item.label}</span>
            </div>
          </Link>
        ))}
      </div>

      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 px-4 py-3 mb-2">
          <Avatar className="h-9 w-9 border border-sidebar-border">
            <AvatarImage src={user.avatar} />
            <AvatarFallback className="bg-sidebar-accent text-sidebar-accent-foreground">
              {user.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium truncate text-sidebar-foreground">{user.name}</p>
            <p className="text-xs text-sidebar-foreground/60 truncate capitalize">{user.role.replace('_', ' ')}</p>
          </div>
        </div>
        <Button 
          variant="ghost" 
          className="w-full justify-start text-sidebar-foreground/70 hover:text-destructive hover:bg-destructive/10"
          onClick={logout}
        >
          <LogOut size={18} className="mr-2" />
          Log Out
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 bg-sidebar border-r border-sidebar-border flex-shrink-0">
        <NavContent />
      </aside>

      {/* Mobile Sidebar */}
      <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="md:hidden absolute top-4 left-4 z-50">
            <Menu />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0 w-64 bg-sidebar border-r border-sidebar-border">
          <NavContent />
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <main className="flex-1 overflow-auto relative w-full h-screen">
        <div className="max-w-7xl mx-auto p-3 sm:p-4 md:p-8 pt-16 sm:pt-16 md:pt-8">
          {children}
        </div>
      </main>
    </div>
  );
}
