import { useAuth } from "@/lib/auth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Box, Truck, CheckCircle } from "lucide-react";

export default function VendorDashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold text-foreground">Vendor Portal</h1>
          <p className="text-muted-foreground">Manage orders and deliveries.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <Card>
           <CardContent className="p-6 flex items-center gap-4">
             <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
               <Box size={24} />
             </div>
             <div>
               <p className="text-sm text-muted-foreground">Active POs</p>
               <h3 className="text-2xl font-bold">3</h3>
             </div>
           </CardContent>
         </Card>
         <Card>
           <CardContent className="p-6 flex items-center gap-4">
             <div className="p-3 bg-orange-100 text-orange-600 rounded-lg">
               <Truck size={24} />
             </div>
             <div>
               <p className="text-sm text-muted-foreground">Pending Delivery</p>
               <h3 className="text-2xl font-bold">1</h3>
             </div>
           </CardContent>
         </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-heading">Purchase Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { po: "PO-2024-001", item: "Cement Bags (50kg)", qty: "100", status: "Delivered", date: "2024-05-10" },
              { po: "PO-2024-005", item: "Steel Rods 12mm", qty: "2500 kg", status: "Pending", date: "2024-05-18" },
              { po: "PO-2024-008", item: "Bricks", qty: "5000 pcs", status: "Accepted", date: "2024-05-20" },
            ].map((order, i) => (
              <div key={i} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/20">
                 <div>
                   <div className="flex items-center gap-2">
                     <span className="font-mono text-xs text-muted-foreground">{order.po}</span>
                     <Badge variant={order.status === 'Pending' ? 'outline' : order.status === 'Delivered' ? 'default' : 'secondary'}>
                       {order.status}
                     </Badge>
                   </div>
                   <p className="font-bold mt-1">{order.item}</p>
                   <p className="text-xs text-muted-foreground">Qty: {order.qty} • Date: {order.date}</p>
                 </div>
                 <div className="flex gap-2">
                   {order.status === 'Pending' && (
                     <Button size="sm">Accept Order</Button>
                   )}
                   {order.status === 'Accepted' && (
                     <Button size="sm" className="bg-green-600 hover:bg-green-700">Mark Delivered</Button>
                   )}
                 </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
