import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocation } from "wouter";
import { CheckCircle2, ChevronRight, Copy, CreditCard, Landmark, Truck } from "lucide-react";
import { Product } from "@/hooks/useProducts";
import { useOrders } from "@/hooks/useOrders";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";

const orderSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  fatherName: z.string().min(2, "Father's name is required"),
  mobile: z.string().regex(/^(\+92|0)?3\d{9}$/, "Valid Pakistani mobile number required"),
  whatsapp: z.string().min(10, "WhatsApp number is required"),
  email: z.string().email("Valid email is required"),
  cnic: z.string().regex(/^\d{5}-\d{7}-\d$/, "CNIC format must be XXXXX-XXXXXXX-X"),
  gender: z.string().min(1, "Gender is required"),
  city: z.string().min(2, "City is required"),
  district: z.string().min(2, "District is required"),
  address: z.string().min(10, "Complete address is required"),
  postalCode: z.string().min(4, "Postal code is required"),
  paymentMethod: z.string().min(1, "Payment method is required"),
  notes: z.string().optional(),
});

type OrderFormValues = z.infer<typeof orderSchema>;

interface OrderFormProps {
  product?: Product;
  cartItems?: { product: Product; quantity: number }[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function OrderForm({ product, cartItems, open, onOpenChange }: OrderFormProps) {
  const [, navigate] = useLocation();
  const { addOrder } = useOrders();
  const [coupons] = useLocalStorage("jb_coupons", []);
  
  const [step, setStep] = useState(1);
  const [quantity, setQuantity] = useState(1);
  const [couponCode, setCouponCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState<{ amount: number; type: "percentage" | "fixed" } | null>(null);

  const form = useForm<OrderFormValues>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      fullName: "",
      fatherName: "",
      mobile: "",
      whatsapp: "",
      email: "",
      cnic: "",
      gender: "",
      city: "",
      district: "",
      address: "",
      postalCode: "",
      paymentMethod: "COD",
      notes: "",
    },
  });

  const isCartOrder = !!cartItems;
  
  const calculateSubtotal = () => {
    if (isCartOrder) {
      return cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0);
    }
    return (product?.price || 0) * quantity;
  };

  const subtotal = calculateSubtotal();
  const discountAmount = appliedDiscount 
    ? appliedDiscount.type === "percentage" 
      ? (subtotal * appliedDiscount.amount) / 100 
      : appliedDiscount.amount 
    : 0;
  const totalAmount = subtotal - discountAmount;

  const handleApplyCoupon = () => {
    const coupon = coupons.find((c: any) => c.code.toUpperCase() === couponCode.toUpperCase() && c.active);
    if (coupon) {
      setAppliedDiscount({ amount: coupon.discount, type: coupon.type });
    } else {
      setAppliedDiscount(null);
    }
  };

  const onSubmit = (data: OrderFormValues) => {
    const orderId = `JB-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${Math.floor(1000 + Math.random() * 9000)}`;
    
    const newOrder = {
      id: orderId,
      ...data,
      totalAmount,
      discount: discountAmount,
      couponCode: appliedDiscount ? couponCode : undefined,
      status: "pending" as const,
      createdAt: new Date().toISOString(),
      ...(isCartOrder ? {
        items: cartItems.map(item => ({
          productId: item.product.id,
          productName: item.product.name,
          quantity: item.quantity,
          price: item.product.price
        }))
      } : {
        productId: product?.id,
        productName: product?.name,
        quantity,
        price: product?.price
      })
    };

    addOrder(newOrder);
    onOpenChange(false);
    navigate(`/order-success?id=${orderId}`);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">Checkout</DialogTitle>
          <DialogDescription>
            {step === 1 ? "Please enter your delivery details." : "Review your order and select payment method."}
          </DialogDescription>
        </DialogHeader>

        <div className="flex items-center justify-center mb-6">
          <div className={`flex items-center justify-center w-8 h-8 rounded-full ${step >= 1 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>1</div>
          <div className={`h-1 w-16 ${step >= 2 ? 'bg-primary' : 'bg-muted'}`}></div>
          <div className={`flex items-center justify-center w-8 h-8 rounded-full ${step >= 2 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>2</div>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            
            {step === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField control={form.control} name="fullName" render={({ field }) => (
                  <FormItem><FormLabel>Full Name *</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="fatherName" render={({ field }) => (
                  <FormItem><FormLabel>Father's Name *</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="mobile" render={({ field }) => (
                  <FormItem><FormLabel>Mobile Number *</FormLabel><FormControl><Input placeholder="03001234567" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="whatsapp" render={({ field }) => (
                  <FormItem><FormLabel>WhatsApp Number *</FormLabel><FormControl><Input placeholder="03001234567" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="email" render={({ field }) => (
                  <FormItem><FormLabel>Email *</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="cnic" render={({ field }) => (
                  <FormItem><FormLabel>CNIC *</FormLabel><FormControl><Input placeholder="12345-1234567-1" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="gender" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Gender *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="Select gender" /></SelectTrigger></FormControl>
                      <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="city" render={({ field }) => (
                  <FormItem><FormLabel>City *</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="district" render={({ field }) => (
                  <FormItem><FormLabel>District *</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="postalCode" render={({ field }) => (
                  <FormItem><FormLabel>Postal Code *</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="address" render={({ field }) => (
                  <FormItem className="col-span-1 md:col-span-2"><FormLabel>Complete Address *</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                
                <div className="col-span-1 md:col-span-2 mt-4 flex justify-end">
                  <Button type="button" onClick={() => form.trigger().then(valid => { if(valid) setStep(2); })}>
                    Continue to Payment <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h3 className="font-medium mb-3">Order Summary</h3>
                  
                  {!isCartOrder ? (
                    <div className="flex justify-between items-center mb-2 text-sm">
                      <span>{product?.name} x {quantity}</span>
                      <span>Rs. {(product?.price || 0) * quantity}</span>
                    </div>
                  ) : (
                    cartItems.map((item, i) => (
                      <div key={i} className="flex justify-between items-center mb-2 text-sm">
                        <span>{item.product.name} x {item.quantity}</span>
                        <span>Rs. {item.product.price * item.quantity}</span>
                      </div>
                    ))
                  )}
                  
                  {!isCartOrder && (
                    <div className="flex items-center gap-4 my-4">
                      <Label>Quantity:</Label>
                      <div className="flex items-center gap-2">
                        <Button type="button" variant="outline" size="icon" className="h-8 w-8" onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</Button>
                        <span className="w-8 text-center">{quantity}</span>
                        <Button type="button" variant="outline" size="icon" className="h-8 w-8" onClick={() => setQuantity(quantity + 1)}>+</Button>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-2 mt-4">
                    <Input placeholder="Coupon Code" value={couponCode} onChange={(e) => setCouponCode(e.target.value)} />
                    <Button type="button" variant="secondary" onClick={handleApplyCoupon}>Apply</Button>
                  </div>

                  <Separator className="my-4" />
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>Rs. {subtotal}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-sm text-primary">
                        <span>Discount ({couponCode})</span>
                        <span>- Rs. {discountAmount}</span>
                      </div>
                    )}
                    <div className="flex justify-between font-bold text-lg pt-2">
                      <span>Total</span>
                      <span>Rs. {totalAmount}</span>
                    </div>
                  </div>
                </div>

                <FormField control={form.control} name="paymentMethod" render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel className="text-base">Payment Method</FormLabel>
                    <FormControl>
                      <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormItem>
                          <Label className="cursor-pointer border rounded-lg p-4 flex flex-col items-center gap-2 hover:bg-muted/50 [&:has([data-state=checked])]:border-primary">
                            <RadioGroupItem value="COD" className="sr-only" />
                            <Truck className="h-6 w-6 mb-1" />
                            <span className="font-medium">Cash on Delivery</span>
                          </Label>
                        </FormItem>
                        <FormItem>
                          <Label className="cursor-pointer border rounded-lg p-4 flex flex-col items-center gap-2 hover:bg-muted/50 [&:has([data-state=checked])]:border-primary">
                            <RadioGroupItem value="Easypaisa" className="sr-only" />
                            <CreditCard className="h-6 w-6 mb-1" />
                            <span className="font-medium">Easypaisa</span>
                          </Label>
                        </FormItem>
                        <FormItem>
                          <Label className="cursor-pointer border rounded-lg p-4 flex flex-col items-center gap-2 hover:bg-muted/50 [&:has([data-state=checked])]:border-primary">
                            <RadioGroupItem value="JazzCash" className="sr-only" />
                            <CreditCard className="h-6 w-6 mb-1" />
                            <span className="font-medium">JazzCash</span>
                          </Label>
                        </FormItem>
                        <FormItem>
                          <Label className="cursor-pointer border rounded-lg p-4 flex flex-col items-center gap-2 hover:bg-muted/50 [&:has([data-state=checked])]:border-primary">
                            <RadioGroupItem value="Bank Transfer" className="sr-only" />
                            <Landmark className="h-6 w-6 mb-1" />
                            <span className="font-medium">Bank Transfer</span>
                          </Label>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                {form.watch("paymentMethod") === "Easypaisa" && (
                  <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-md text-sm">
                    <p className="font-medium mb-1">Easypaisa Account Details:</p>
                    <p>Title: Jameel Bakers</p>
                    <p className="font-mono mt-1">0300-1234567</p>
                  </div>
                )}
                
                {form.watch("paymentMethod") === "JazzCash" && (
                  <div className="bg-orange-50 dark:bg-orange-950/30 p-4 rounded-md text-sm">
                    <p className="font-medium mb-1">JazzCash Account Details:</p>
                    <p>Title: Jameel Bakers</p>
                    <p className="font-mono mt-1">0300-7654321</p>
                  </div>
                )}
                
                {form.watch("paymentMethod") === "Bank Transfer" && (
                  <div className="bg-green-50 dark:bg-green-950/30 p-4 rounded-md text-sm">
                    <p className="font-medium mb-1">Bank Account Details:</p>
                    <p>Bank: Meezan Bank</p>
                    <p>Title: Jameel Bakers</p>
                    <p className="font-mono mt-1">01234567890123</p>
                  </div>
                )}

                <FormField control={form.control} name="notes" render={({ field }) => (
                  <FormItem><FormLabel>Order Notes (Optional)</FormLabel><FormControl><Textarea placeholder="Special instructions for delivery..." {...field} /></FormControl><FormMessage /></FormItem>
                )} />

                <div className="flex justify-between pt-4">
                  <Button type="button" variant="outline" onClick={() => setStep(1)}>Back</Button>
                  <Button type="submit" className="w-1/2">Place Order - Rs. {totalAmount}</Button>
                </div>
              </div>
            )}
            
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
