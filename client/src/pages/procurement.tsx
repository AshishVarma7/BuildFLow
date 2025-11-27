import { MATERIAL_REQUESTS, PROJECTS } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Package, Search, Filter, CheckCircle, Clock, AlertCircle, TrendingUp, ArrowUp, ArrowDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

export default function ProcurementPage() {
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredRequests = MATERIAL_REQUESTS.filter(req => {
    const matchesSearch = req.item.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || req.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    pending: MATERIAL_REQUESTS.filter(r => r.status === 'Pending').length,
    approved: MATERIAL_REQUESTS.filter(r => r.status === 'Approved').length,
    delivered: MATERIAL_REQUESTS.filter(r => r.status === 'Delivered').length,
    total: MATERIAL_REQUESTS.length,
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Pending': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Approved': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Ordered': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Delivered': return 'bg-green-100 text-green-700 border-green-200';
      case 'Rejected': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'Pending': return <Clock size={16} />;
      case 'Approved': return <CheckCircle size={16} />;
      case 'Delivered': return <CheckCircle size={16} />;
      case 'Rejected': return <AlertCircle size={16} />;
      default: return <Package size={16} />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-heading font-bold text-foreground">Procurement Management</h1>
          <p className="text-muted-foreground mt-1">Track and manage all material requests and deliveries</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-yellow-50 to-background border border-yellow-200 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="p-3 bg-yellow-100 rounded-lg text-yellow-600">
                <Clock size={24} />
              </div>
              <span className="text-xs font-bold text-yellow-600 bg-yellow-100 px-2 py-1 rounded-full">PENDING</span>
            </div>
            <p className="text-sm text-muted-foreground uppercase tracking-wide font-medium">Awaiting Approval</p>
            <h3 className="text-4xl font-heading font-bold text-yellow-700 mt-2">{stats.pending}</h3>
            <p className="text-xs text-muted-foreground mt-2">requires your action</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-background border border-blue-200 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="p-3 bg-blue-100 rounded-lg text-blue-600">
                <CheckCircle size={24} />
              </div>
              <span className="text-xs font-bold text-blue-600 bg-blue-100 px-2 py-1 rounded-full">APPROVED</span>
            </div>
            <p className="text-sm text-muted-foreground uppercase tracking-wide font-medium">Approved</p>
            <h3 className="text-4xl font-heading font-bold text-blue-700 mt-2">{stats.approved}</h3>
            <p className="text-xs text-muted-foreground mt-2">ready to order</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-background border border-green-200 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="p-3 bg-green-100 rounded-lg text-green-600">
                <TrendingUp size={24} />
              </div>
              <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded-full">DELIVERED</span>
            </div>
            <p className="text-sm text-muted-foreground uppercase tracking-wide font-medium">Delivered</p>
            <h3 className="text-4xl font-heading font-bold text-green-700 mt-2">{stats.delivered}</h3>
            <p className="text-xs text-muted-foreground mt-2">completed orders</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-background border border-purple-200 shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="p-3 bg-purple-100 rounded-lg text-purple-600">
                <Package size={24} />
              </div>
              <span className="text-xs font-bold text-purple-600 bg-purple-100 px-2 py-1 rounded-full">TOTAL</span>
            </div>
            <p className="text-sm text-muted-foreground uppercase tracking-wide font-medium">Total Requests</p>
            <h3 className="text-4xl font-heading font-bold text-purple-700 mt-2">{stats.total}</h3>
            <p className="text-xs text-muted-foreground mt-2">all time</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card className="shadow-md">
        <CardHeader className="pb-4">
          <CardTitle className="font-heading flex items-center gap-2">
            <Filter size={20} /> Filters & Search
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
              <Input
                placeholder="Search materials..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="w-full md:w-48">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="Approved">Approved</SelectItem>
                  <SelectItem value="Ordered">Ordered</SelectItem>
                  <SelectItem value="Delivered">Delivered</SelectItem>
                  <SelectItem value="Rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Procurement Requests Table */}
      <Card className="shadow-lg border-l-4 border-l-primary">
        <CardHeader className="pb-4">
          <CardTitle className="font-heading flex items-center gap-2">
            <Package size={22} className="text-primary" /> Material Requests
          </CardTitle>
          <p className="text-sm text-muted-foreground mt-2">{filteredRequests.length} request(s) found</p>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 border-b-2 border-border">
                <tr>
                  <th className="px-6 py-4 text-left font-heading font-bold text-foreground uppercase tracking-wide">Item</th>
                  <th className="px-6 py-4 text-left font-heading font-bold text-foreground uppercase tracking-wide">Quantity</th>
                  <th className="px-6 py-4 text-left font-heading font-bold text-foreground uppercase tracking-wide">Needed By</th>
                  <th className="px-6 py-4 text-left font-heading font-bold text-foreground uppercase tracking-wide">Requested By</th>
                  <th className="px-6 py-4 text-center font-heading font-bold text-foreground uppercase tracking-wide">Status</th>
                  <th className="px-6 py-4 text-center font-heading font-bold text-foreground uppercase tracking-wide">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredRequests.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">
                      <Package size={32} className="mx-auto opacity-20 mb-2" />
                      <p className="text-sm">No requests found</p>
                    </td>
                  </tr>
                ) : (
                  filteredRequests.map((req) => (
                    <tr key={req.id} className="hover:bg-muted/50 transition-colors">
                      <td className="px-6 py-4 font-semibold text-foreground">{req.item}</td>
                      <td className="px-6 py-4 text-muted-foreground">{req.quantity} {req.unit}</td>
                      <td className="px-6 py-4 text-muted-foreground font-medium">{req.neededBy}</td>
                      <td className="px-6 py-4 text-muted-foreground">{req.requestedBy}</td>
                      <td className="px-6 py-4 text-center">
                        <Badge variant="outline" className={`${getStatusColor(req.status)} font-semibold flex items-center gap-1 justify-center mx-auto w-fit`}>
                          {getStatusIcon(req.status)}
                          {req.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-center">
                        {req.status === 'Pending' && (
                          <div className="flex gap-2 justify-center">
                            <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white h-8 text-xs font-semibold">
                              ✓ Approve
                            </Button>
                            <Button size="sm" className="bg-red-100 text-red-600 hover:bg-red-200 h-8 text-xs font-semibold">
                              ✕ Reject
                            </Button>
                          </div>
                        )}
                        {req.status !== 'Pending' && (
                          <span className="text-xs text-muted-foreground italic">—</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
