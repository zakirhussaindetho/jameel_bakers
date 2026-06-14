import { useState } from "react";
import { useParams } from "wouter";
import { Share2, ShoppingBag, Heart, Minus, Plus, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { useProducts } from "@/hooks/useProducts";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { useReviews } from "@/hooks/useReviews";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { StarRating } from "@/components/products/StarRating";
import { ProductGrid } from "@/components/products/ProductGrid";
import { OrderForm } from "@/components/orders/OrderForm";

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { products } = useProducts();
  const { addToCart } = useCart();
  const { wishlist, toggleWishlist } = useWishlist();
  const { getProductReviews } = useReviews();
  
  const product = products.find(p => p.id === id);
  const relatedProducts = products.filter(p => p.category === product?.category && p.id !== id).slice(0, 4);
  const reviews = getProductReviews(id || "", true);
  
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [showOrderForm, setShowOrderForm] = useState(false);

  if (!product) {
    return <div className="container py-20 text-center text-xl">Product not found</div>;
  }

  const isWishlisted = wishlist.includes(product.id);

  const handleAddToCart = () => {
    addToCart(product.id, quantity);
    toast.success(`${quantity} ${product.name} added to cart`);
  };

  const handleToggleWishlist = () => {
    toggleWishlist(product.id);
    toast.success(isWishlisted ? "Removed from wishlist" : "Added to wishlist");
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied to clipboard");
    } catch (err) {
      toast.error("Failed to copy link");
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-16">
        {/* Images */}
        <div className="space-y-4">
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-muted border group">
            <img 
              src={product.images[activeImage]} 
              alt={product.name} 
              className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110 cursor-zoom-in"
            />
            {product.discount && product.discount > 0 && (
              <Badge className="absolute top-4 left-4 text-sm px-3 py-1 bg-destructive text-destructive-foreground">
                {product.discount}% OFF
              </Badge>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
              {product.images.map((img, i) => (
                <button 
                  key={i} 
                  onClick={() => setActiveImage(i)}
                  className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 ${activeImage === i ? "border-primary" : "border-transparent opacity-70"}`}
                >
                  <img src={img} alt="" className="object-cover w-full h-full" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{product.category}</span>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" onClick={handleShare} className="rounded-full">
                <Share2 className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" onClick={handleToggleWishlist} className={`rounded-full ${isWishlisted ? "text-red-500 hover:text-red-600" : ""}`}>
                <Heart className={`h-4 w-4 ${isWishlisted ? "fill-current" : ""}`} />
              </Button>
            </div>
          </div>
          
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">{product.name}</h1>
          
          <div className="flex items-center gap-4 mb-6">
            <StarRating rating={product.rating} count={product.reviewCount} />
            <Separator orientation="vertical" className="h-5" />
            <div className="flex items-center gap-1.5 text-sm">
              <div className={`h-2 w-2 rounded-full ${product.stock > 10 ? 'bg-green-500' : product.stock > 0 ? 'bg-amber-500' : 'bg-red-500'}`} />
              <span className="text-muted-foreground">
                {product.stock > 10 ? 'In Stock' : product.stock > 0 ? `Low Stock (${product.stock} left)` : 'Out of Stock'}
              </span>
            </div>
          </div>
          
          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-3xl font-bold">Rs. {product.price}</span>
            {product.originalPrice && (
              <span className="text-lg text-muted-foreground line-through">Rs. {product.originalPrice}</span>
            )}
          </div>
          
          <p className="text-muted-foreground mb-8 leading-relaxed">
            {product.description}
          </p>
          
          <div className="flex flex-wrap gap-2 mb-8">
            {product.tags.map(tag => (
              <Badge key={tag} variant="secondary" className="bg-secondary/50 font-normal">
                {tag}
              </Badge>
            ))}
          </div>
          
          <div className="mt-auto pt-8 border-t">
            <div className="flex items-center gap-4 mb-4">
              <span className="font-medium">Quantity:</span>
              <div className="flex items-center border rounded-md">
                <Button variant="ghost" size="icon" className="rounded-none h-10 w-10" onClick={() => setQuantity(Math.max(1, quantity - 1))} disabled={product.stock === 0}>
                  <Minus className="h-4 w-4" />
                </Button>
                <div className="w-12 text-center font-medium">{quantity}</div>
                <Button variant="ghost" size="icon" className="rounded-none h-10 w-10" onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} disabled={product.stock === 0}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                variant="outline" 
                className="flex-1 border-primary text-primary hover:bg-primary/5" 
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                <ShoppingBag className="mr-2 h-5 w-5" /> Add to Cart
              </Button>
              <Button 
                size="lg" 
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 shadow-md"
                onClick={() => setShowOrderForm(true)}
                disabled={product.stock === 0}
              >
                Buy Now
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Reviews Section */}
      <div className="my-16">
        <h2 className="font-serif text-2xl font-bold mb-6">Customer Reviews</h2>
        {reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map(review => (
              <div key={review.id} className="bg-card border rounded-xl p-6 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="font-medium text-lg">{review.customerName}</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  <StarRating rating={review.rating} />
                </div>
                <p className="text-muted-foreground">{review.comment}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-muted/30 rounded-xl p-8 text-center text-muted-foreground border border-dashed">
            <AlertCircle className="mx-auto h-8 w-8 mb-2 opacity-50" />
            <p>No reviews yet for this product. Be the first to review!</p>
          </div>
        )}
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-16">
          <h2 className="font-serif text-2xl font-bold mb-6">You Might Also Like</h2>
          <ProductGrid products={relatedProducts} />
        </div>
      )}

      {showOrderForm && (
        <OrderForm 
          product={{...product, price: product.price * quantity}} // Pass multiplied price to form if it uses quantity 1 inside
          open={showOrderForm} 
          onOpenChange={setShowOrderForm} 
        />
      )}
    </div>
  );
}
