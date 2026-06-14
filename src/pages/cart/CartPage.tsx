import { useState } from "react";
import { Link } from "wouter";
import { ShoppingBag, Trash2, Minus, Plus, ArrowRight } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { useProducts } from "@/hooks/useProducts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { OrderForm } from "@/components/orders/OrderForm";

export function CartPage() {
  const { cart, updateQuantity, removeFromCart, getCartTotal } = useCart();
  const { products } = useProducts();
  const [showOrderForm, setShowOrderForm] = useState(false);

  const cartItems = cart.map(item => ({
    product: products.find(p => p.id === item.productId)!,
    quantity: item.quantity
  })).filter(item => item.product !== undefined);

  const subtotal = getCartTotal(products);

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="h-24 w-24 bg-muted rounded-full flex items-center justify-center mb-6">
          <ShoppingBag className="h-10 w-10 text-muted-foreground" />
        </div>
        <h1 className="font-serif text-3xl font-bold mb-4">Your cart is empty</h1>
        <p className="text-muted-foreground max-w-md mx-auto mb-8">
          Looks like you haven't added any delicious artisan bakes to your cart yet.
        </p>
        <Link href="/products">
          <Button size="lg" className="px-8">Browse Menu</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="font-serif text-3xl font-bold mb-8">Shopping Cart</h1>

      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
        <div className="flex-1">
          <div className="rounded-xl border bg-card overflow-hidden shadow-sm">
            <div className="hidden sm:grid sm:grid-cols-12 gap-4 p-4 border-b bg-muted/30 text-sm font-medium text-muted-foreground">
              <div className="sm:col-span-6">Product</div>
              <div className="sm:col-span-3 text-center">Quantity</div>
              <div className="sm:col-span-2 text-right">Total</div>
              <div className="sm:col-span-1"></div>
            </div>

            <div className="divide-y">
              {cartItems.map(({ product, quantity }) => (
                <div key={product.id} className="p-4 flex flex-col sm:grid sm:grid-cols-12 gap-4 items-center">
                  <div className="w-full sm:col-span-6 flex items-center gap-4">
                    <div className="h-20 w-20 rounded-md overflow-hidden bg-muted flex-shrink-0">
                      <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover" />
                    </div>
                    <div>
                      <Link href={`/products/${product.id}`} className="font-medium hover:text-primary transition-colors line-clamp-2">
                        {product.name}
                      </Link>
                      <div className="text-sm text-muted-foreground mt-1">Rs. {product.price}</div>
                    </div>
                  </div>

                  <div className="w-full sm:col-span-3 flex justify-between sm:justify-center items-center mt-2 sm:mt-0">
                    <span className="sm:hidden text-sm text-muted-foreground">Quantity:</span>
                    <div className="flex items-center border rounded-md">
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-none" onClick={() => updateQuantity(product.id, quantity - 1)}>
                        <Minus className="h-3 w-3" />
                      </Button>
                      <div className="w-8 text-center text-sm font-medium">{quantity}</div>
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-none" onClick={() => updateQuantity(product.id, quantity + 1)}>
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>

                  <div className="w-full sm:col-span-2 flex justify-between sm:justify-end items-center mt-2 sm:mt-0 font-medium">
                    <span className="sm:hidden text-sm text-muted-foreground">Total:</span>
                    Rs. {product.price * quantity}
                  </div>

                  <div className="w-full sm:col-span-1 flex justify-end">
                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 -mr-2" onClick={() => removeFromCart(product.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-6 flex justify-between items-center">
            <Link href="/products">
              <Button variant="outline" className="text-muted-foreground">Continue Shopping</Button>
            </Link>
          </div>
        </div>

        <div className="w-full lg:w-[380px] flex-shrink-0">
          <div className="rounded-xl border bg-card shadow-sm p-6 sticky top-24">
            <h2 className="font-serif text-xl font-bold mb-4">Order Summary</h2>
            
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal ({cart.length} items)</span>
                <span>Rs. {subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span>Calculated at checkout</span>
              </div>
            </div>

            <Separator className="my-4" />

            <div className="flex justify-between font-bold text-lg mb-6">
              <span>Total</span>
              <span>Rs. {subtotal}</span>
            </div>

            <Button 
              size="lg" 
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-md"
              onClick={() => setShowOrderForm(true)}
            >
              Proceed to Checkout <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            
            <p className="text-xs text-center text-muted-foreground mt-4">
              Secure checkout with local payment methods.
            </p>
          </div>
        </div>
      </div>

      {showOrderForm && (
        <OrderForm 
          cartItems={cartItems} 
          open={showOrderForm} 
          onOpenChange={setShowOrderForm} 
        />
      )}
    </div>
  );
}
