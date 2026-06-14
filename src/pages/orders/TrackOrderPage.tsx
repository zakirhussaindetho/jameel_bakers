import { useState, useEffect } from "react";
import { Search, Package, Clock, Truck, CheckCircle2, AlertCircle } from "lucide-react";
import { useOrders } from "@/hooks/useOrders";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function TrackOrderPage() {
  const { getOrderById } = useOrders();
  const searchParams = new URLSearchParams(window.location.search);
  const initialId = searchParams.get("id") || "";
  
  const [orderId, setOrderId] = useState(initialId);
  const [searchId, setSearchId] = useState(initialId);
  const [error, setError] = useState(false);

  const order = searchId ? getOrderById(searchId) : null;

  useEffect(() => {
    if (searchId && !order) {
      setError(true);
    } else {
      setError(false);
    }
  }, [searchId, order]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (orderId.trim()) {
      setSearchId(orderId.trim());
    }
  };

  const statusSteps = [
    { id: "pending", label: "Order Placed", icon: <Clock className="h-5 w-5" /> },
    { id: "processing", label: "Processing", icon: <Package className="h-5 w-5" /> },
    { id: "shipped", label: "On the Way", icon: <Truck className="h-5 w-5" /> },
    { id: "delivered", label: "Delivered", icon: <CheckCircle2 className="h-5 w-5" /> }
  ];

  const getStatusIndex = (status: string) => {
    if (status === "cancelled") return -1;
    return statusSteps.findIndex(s => s.id === status);
  };

  const currentStep = order ? getStatusIndex(order.status) : -1;

  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl min-h-[60vh]">
      <div className="text-center mb-12">
        <h1 className="font-serif text-4xl font-bold mb-4">Track Your Order</h1>
        <p className="text-muted-foreground">Enter your Order ID to see the current status of your delivery.</p>
      </div>

      <form onSubmit={handleSearch} className="flex gap-2 max-w-md mx-auto mb-12">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input 
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder="e.g. JB-20240501-1234" 
            className="pl-9 h-12"
          />
        </div>
        <Button type="submit" className="h-12 px-6">Track</Button>
      </form>

      {error && (
        <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-6 text-center text-destructive">
          <AlertCircle className="h-8 w-8 mx-auto mb-2 opacity-80" />
          <p className="font-medium">Order not found</p>
          <p className="text-sm opacity-80">Please check your Order ID and try again.</p>
        </div>
      )}

      {order && (
        <div className="bg-card border rounded-2xl shadow-sm overflow-hidden">
          <div className="bg-muted/30 p-6 border-b flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Order ID</p>
              <p className="font-mono font-bold text-lg">{order.id}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Date Placed</p>
              <p className="font-medium">{new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
          </div>

          <div className="p-8">
            {order.status === "cancelled" ? (
              <div className="text-center py-8">
                <div className="inline-flex h-16 w-16 bg-destructive/10 text-destructive items-center justify-center rounded-full mb-4">
                  <AlertCircle className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-destructive mb-2">Order Cancelled</h3>
                <p className="text-muted-foreground">This order has been cancelled. Please contact support for details.</p>
              </div>
            ) : (
              <div className="relative">
                <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-muted -translate-x-1/2"></div>
                
                <div className="space-y-8 relative">
                  {statusSteps.map((step, index) => {
                    const isCompleted = index <= currentStep;
                    const isCurrent = index === currentStep;
                    
                    return (
                      <div key={step.id} className={`flex items-center md:justify-between flex-row md:even:flex-row-reverse gap-8 ${isCompleted ? 'opacity-100' : 'opacity-40'}`}>
                        <div className="hidden md:block w-1/2 md:text-right pr-12 md:even:pr-0 md:even:pl-12 md:even:text-left">
                          <p className={`font-medium ${isCurrent ? 'text-primary font-bold' : ''}`}>{step.label}</p>
                          {isCurrent && <p className="text-sm text-muted-foreground mt-1">Current status</p>}
                        </div>
                        
                        <div className={`relative z-10 flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center border-4 border-card ${isCompleted ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                          {step.icon}
                        </div>
                        
                        <div className="w-1/2 md:hidden">
                          <p className={`font-medium ${isCurrent ? 'text-primary font-bold' : ''}`}>{step.label}</p>
                          {isCurrent && <p className="text-sm text-muted-foreground mt-1">Current status</p>}
                        </div>
                        
                        <div className="hidden md:block w-1/2"></div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
