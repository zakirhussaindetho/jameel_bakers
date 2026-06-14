import { Link } from "wouter";
import { Heart, ShoppingBag } from "lucide-react";
import { Product } from "@/hooks/useProducts";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StarRating } from "./StarRating";
import { toast } from "sonner";
import { useState } from "react";
import { OrderForm } from "../orders/OrderForm";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { wishlist, toggleWishlist } = useWishlist();
  const [showOrderForm, setShowOrderForm] = useState(false);
  
  const isWishlisted = wishlist.includes(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product.id, 1);
    toast.success(`${product.name} added to cart`);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
    if (isWishlisted) {
      toast.info("Removed from wishlist");
    } else {
      toast.success("Added to wishlist");
    }
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowOrderForm(true);
  };

  return (
    <>
      <Link href={`/products/${product.id}`}>
        <Card className="group overflow-hidden cursor-pointer border-transparent shadow-sm hover:shadow-md transition-all duration-300">
          <div className="relative aspect-[4/3] overflow-hidden bg-muted">
            {product.discount && product.discount > 0 && (
              <Badge className="absolute top-2 left-2 z-10 bg-destructive text-destructive-foreground">
                {product.discount}% OFF
              </Badge>
            )}
            <Button
              variant="secondary"
              size="icon"
              className={`absolute top-2 right-2 z-10 h-8 w-8 rounded-full bg-background/80 backdrop-blur hover:bg-background ${isWishlisted ? "text-red-500" : "text-foreground"}`}
              onClick={handleToggleWishlist}
            >
              <Heart className={`h-4 w-4 ${isWishlisted ? "fill-current" : ""}`} />
            </Button>
            
            <img
              src={product.images[0]}
              alt={product.name}
              className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
            />
            
            <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 bg-gradient-to-t from-black/60 to-transparent">
              <Button onClick={handleBuyNow} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm">
                Buy Now
              </Button>
            </div>
          </div>
          
          <CardContent className="p-4">
            <div className="text-xs text-muted-foreground mb-1 font-medium">{product.category}</div>
            <h3 className="font-serif font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors">
              {product.name}
            </h3>
            <div className="mt-2 flex items-center justify-between">
              <div className="flex flex-col">
                <div className="flex items-baseline gap-2">
                  <span className="font-bold text-lg">Rs. {product.price}</span>
                  {product.originalPrice && (
                    <span className="text-xs text-muted-foreground line-through">Rs. {product.originalPrice}</span>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter className="px-4 pb-4 pt-0 flex justify-between items-center">
            <StarRating rating={product.rating} count={product.reviewCount} size="sm" />
            <Button variant="ghost" size="icon" onClick={handleAddToCart} className="h-8 w-8 text-primary hover:bg-primary/10 hover:text-primary">
              <ShoppingBag className="h-4 w-4" />
            </Button>
          </CardFooter>
        </Card>
      </Link>
      
      {showOrderForm && (
        <OrderForm 
          product={product} 
          open={showOrderForm} 
          onOpenChange={setShowOrderForm} 
        />
      )}
    </>
  );
}
