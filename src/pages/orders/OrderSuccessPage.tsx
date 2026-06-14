import { Link, useLocation } from "wouter";
import { useEffect } from "react";
import { CheckCircle2, ArrowRight, Package, MapPin } from "lucide-react";
import { useOrders } from "@/hooks/useOrders";
import { Button } from "@/components/ui/button";

export function OrderSuccessPage() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const orderId = searchParams.get("id");
  const { getOrderById } = useOrders();

  const order = orderId ? getOrderById(orderId) : null;

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-bold mb-4">Order Not Found</h1>
        <p className="text-muted-foreground mb-8">We couldn't find the order you're looking for.</p>
        <Link href="/">
          <Button>Return to Home</Button>
        </Link>
      </div>
    );
  }

  const handleWhatsAppNotify = () => {
    const message = `Assalam o Alaikum Jameel Bakers! I have placed an order. Order ID: ${order.id}. Please confirm my order.`;
    window.open(`https://wa.me/923001234567?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="container mx-auto px-4 py-16 max-w-2xl">
      <div className="bg-card border rounded-2xl p-8 shadow-sm text-center mb-8">
        <div className="inline-flex items-center justify-center h-20 w-20 bg-green-100 text-green-600 rounded-full mb-6">
          <CheckCircle2 className="h-10 w-10" />
        </div>
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Order Confirmed!</h1>
        <p className="text-muted-foreground mb-2">Thank you for your order, {order.fullName}.</p>
        <p className="text-muted-foreground mb-6">We've received your order and will begin processing it shortly.</p>
        
        <div className="bg-muted/50 rounded-lg p-4 inline-block mb-8">
          <p className="text-sm text-muted-foreground mb-1">Order ID</p>
          <p className="font-mono font-bold text-xl">{order.id}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left border-t pt-8">
          <div>
            <h3 className="font-medium flex items-center gap-2 mb-2"><Package className="h-4 w-4 text-primary" /> Order Summary</h3>
            {order.items ? (
              <ul className="text-sm space-y-1 text-muted-foreground">
                {order.items.map((item, i) => (
                  <li key={i}>{item.quantity}x {item.productName}</li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">{order.quantity}x {order.productName}</p>
            )}
            <p className="font-medium mt-2">Total: Rs. {order.totalAmount}</p>
            <p className="text-sm text-muted-foreground">Payment: {order.paymentMethod}</p>
          </div>
          <div>
            <h3 className="font-medium flex items-center gap-2 mb-2"><MapPin className="h-4 w-4 text-primary" /> Delivery Details</h3>
            <p className="text-sm text-muted-foreground">{order.fullName}</p>
            <p className="text-sm text-muted-foreground">{order.mobile}</p>
            <p className="text-sm text-muted-foreground line-clamp-2">{order.address}</p>
            <p className="text-sm text-muted-foreground">{order.city}, {order.district}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button 
          size="lg" 
          className="bg-[#25D366] hover:bg-[#20bd5a] text-white"
          onClick={handleWhatsAppNotify}
        >
          Notify via WhatsApp
        </Button>
        <Link href={`/track-order?id=${order.id}`}>
          <Button size="lg" variant="outline" className="w-full sm:w-auto">
            Track Order
          </Button>
        </Link>
        <Link href="/products">
          <Button size="lg" variant="ghost" className="w-full sm:w-auto group">
            Continue Shopping <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
