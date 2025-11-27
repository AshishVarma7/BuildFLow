import { useAuth } from "@/lib/auth";
import { PROJECTS, MATERIAL_REQUESTS } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, Plus, LayoutGrid, List, AlertCircle, Package, Briefcase, Truck, TrendingUp, BarChart3 } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

export default function ProjectCoordinatorDashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      {/* Enhanced Metrics Header */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-primary text-primary-foreground">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-white/10 rounded-lg">
              <Briefcase size={24} />
            </div>
            <div>
              <p className="text-sm font-medium opacity-80">Active Projects</p>
              <h3 className="text-3xl font-bold">{PROJECTS.filter(p => p.status === 'Construction').length}</h3>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-orange-100 text-orange-600 rounded-lg">
              <Package size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Material Requests</p>
              <h3 className="text-3xl font-bold">{MATERIAL_REQUESTS.length}</h3>
              <p className="text-xs text-muted-foreground">All Time</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
              <Truck size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Deliveries Today</p>
              <h3 className="text-3xl font-bold">3</h3>
              <p className="text-xs text-muted-foreground">In Transit</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-red-100 text-red-600 rounded-lg">
              <AlertCircle size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Critical Issues</p>
              <h3 className="text-3xl font-bold">2</h3>
              <p className="text-xs text-muted-foreground">Require Attention</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="shadow-lg border-l-4 border-l-accent">
          <CardHeader>
            <CardTitle className="font-heading flex items-center gap-2">
              <Package size={22} className="text-accent" /> Go to Procurement
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">Manage all material requests, approvals, and order tracking</p>
            <Button className="w-full bg-accent hover:bg-accent/90" asChild>
              <Link href="/procurement">View Procurement Dashboard →</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-l-4 border-l-primary">
          <CardHeader>
            <CardTitle className="font-heading flex items-center gap-2">
              <TrendingUp size={22} className="text-primary" /> Analytics & Reports
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">View cost trends, BOQ variance, and project analytics</p>
            <Button className="w-full bg-primary hover:bg-primary/90" asChild>
              <Link href="/analytics">View Analytics →</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
