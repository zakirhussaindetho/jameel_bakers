import { useState } from "react";
import { AdminLayout } from "./AdminLayout";
import { useOrders, Order } from "@/hooks/useOrders";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Eye, Download } from "lucide-react";
import { toast } from "sonner";

export function AdminOrders() {
  const { orders, updateOrderStatus } = useOrders();
  const [filter, setFilter] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filteredOrders = filter === "all" 
    ? orders 
    : orders.filter(o => o.status === filter);

  const handleStatusChange = (id: string, status: Order["status"]) => {
    updateOrderStatus(id, status);
    toast.success(`Order status updated to ${status}`);
    if (selectedOrder && selectedOrder.id === id) {
      setSelectedOrder({ ...selectedOrder, status });
    }
  };

  const exportCSV = () => {
    if (orders.length === 0) return toast.error("No orders to export");

    const headers = "Order ID,Date,Customer,Phone,City,Total,Payment,Status\n";
    const csv = orders.map(o => 
      `${o.id},${new Date(o.createdAt).toLocaleDateString()},"${o.fullName}",${o.mobile},"${o.city}",${o.totalAmount},${o.paymentMethod},${o.status}`
    ).join("\n");
    
    const blob = new Blob([headers + csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `jb_orders_${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
  };

  return (
    <AdminLayout>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold">Orders</h1>
        
        <div className="flex items-center gap-4">
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Orders</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="processing">Processing</SelectItem>
              <SelectItem value="shipped">Shipped</SelectItem>
              <SelectItem value="delivered">Delivered</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
          
          <Button variant="outline" onClick={exportCSV}>
            <Download className="mr-2 h-4 w-4" /> Export CSV
          </Button>
        </div>
      </div>

      <div className="bg-card border rounded-lg overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-muted text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium">Order ID</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Customer</th>
              <th className="px-4 py-3 font-medium">Total</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {filteredOrders.map((order) => (
              <tr key={order.id} className="hover:bg-muted/50">
                <td className="px-4 py-3 font-medium">{order.id}</td>
                <td className="px-4 py-3">{new Date(order.createdAt).toLocaleDateString()}</td>
                <td className="px-4 py-3">{order.fullName}</td>
                <td className="px-4 py-3">Rs. {order.totalAmount}</td>
                <td className="px-4 py-3">
                  <Select 
                    value={order.status} 
                    onValueChange={(v: Order["status"]) => handleStatusChange(order.id, v)}
                  >
                    <SelectTrigger className={`h-8 text-xs border-0 ${
                      order.status === 'pending' ? 'bg-amber-100 text-amber-800' : 
                      order.status === 'processing' ? 'bg-blue-100 text-blue-800' : 
                      order.status === 'shipped' ? 'bg-indigo-100 text-indigo-800' : 
                      order.status === 'delivered' ? 'bg-green-100 text-green-800' : 
                      'bg-red-100 text-red-800'
                    }`}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="processing">Processing</SelectItem>
                      <SelectItem value="shipped">Shipped</SelectItem>
                      <SelectItem value="delivered">Delivered</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </td>
                <td className="px-4 py-3 text-right">
                  <Button variant="ghost" size="icon" onClick={() => setSelectedOrder(order)}>
                    <Eye className="h-4 w-4" />
                  </Button>
                </td>
              </tr>
            ))}
            {filteredOrders.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                  No orders found for this filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Dialog open={!!selectedOrder} onOpenChange={(open) => !open && setSelectedOrder(null)}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          {selectedOrder && (
            <>
              <DialogHeader>
                <DialogTitle>Order Details: {selectedOrder.id}</DialogTitle>
              </DialogHeader>
              
              <div className="grid grid-cols-2 gap-6 py-4">
                <div>
                  <h3 className="font-semibold mb-2 text-sm text-muted-foreground uppercase tracking-wider">Customer</h3>
                  <p className="font-medium">{selectedOrder.fullName}</p>
                  <p className="text-sm">{selectedOrder.email}</p>
                  <p className="text-sm">{selectedOrder.mobile} (WA: {selectedOrder.whatsapp})</p>
                </div>
                
                <div>
                  <h3 className="font-semibold mb-2 text-sm text-muted-foreground uppercase tracking-wider">Delivery</h3>
                  <p className="text-sm">{selectedOrder.address}</p>
                  <p className="text-sm">{selectedOrder.city}, {selectedOrder.district}</p>
                  <p className="text-sm">Postal: {selectedOrder.postalCode}</p>
                </div>
                
                <div className="col-span-2 border-t pt-4">
                  <h3 className="font-semibold mb-3 text-sm text-muted-foreground uppercase tracking-wider">Items</h3>
                  {selectedOrder.items ? (
                    <div className="space-y-2">
                      {selectedOrder.items.map((item, i) => (
                        <div key={i} className="flex justify-between text-sm">
                          <span>{item.quantity}x {item.productName}</span>
                          <span>Rs. {item.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex justify-between text-sm">
                      <span>{selectedOrder.quantity}x {selectedOrder.productName}</span>
                      <span>Rs. {selectedOrder.price ? selectedOrder.price * (selectedOrder.quantity || 1) : selectedOrder.totalAmount + (selectedOrder.discount || 0)}</span>
                    </div>
                  )}
                  
                  <div className="mt-4 pt-4 border-t space-y-1 text-sm">
                    {selectedOrder.discount ? (
                      <>
                        <div className="flex justify-between text-muted-foreground">
                          <span>Subtotal</span>
                          <span>Rs. {selectedOrder.totalAmount + selectedOrder.discount}</span>
                        </div>
                        <div className="flex justify-between text-primary">
                          <span>Discount ({selectedOrder.couponCode})</span>
                          <span>- Rs. {selectedOrder.discount}</span>
                        </div>
                      </>
                    ) : null}
                    <div className="flex justify-between font-bold text-base pt-2">
                      <span>Total Paid ({selectedOrder.paymentMethod})</span>
                      <span>Rs. {selectedOrder.totalAmount}</span>
                    </div>
                  </div>
                </div>
                
                {selectedOrder.notes && (
                  <div className="col-span-2 border-t pt-4">
                    <h3 className="font-semibold mb-2 text-sm text-muted-foreground uppercase tracking-wider">Notes</h3>
                    <p className="text-sm bg-muted/50 p-3 rounded-md">{selectedOrder.notes}</p>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
