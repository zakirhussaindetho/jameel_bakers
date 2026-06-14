import { Link } from "wouter";
import { Heart } from "lucide-react";
import { useWishlist } from "@/hooks/useWishlist";
import { useProducts } from "@/hooks/useProducts";
import { ProductGrid } from "@/components/products/ProductGrid";
import { Button } from "@/components/ui/button";

export function WishlistPage() {
  const { wishlist } = useWishlist();
  const { products } = useProducts();

  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  if (wishlistProducts.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="h-24 w-24 bg-muted rounded-full flex items-center justify-center mb-6">
          <Heart className="h-10 w-10 text-muted-foreground" />
        </div>
        <h1 className="font-serif text-3xl font-bold mb-4">Your wishlist is empty</h1>
        <p className="text-muted-foreground max-w-md mx-auto mb-8">
          Save your favorite items here and come back to them later.
        </p>
        <Link href="/products">
          <Button size="lg" className="px-8">Browse Menu</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Heart className="h-6 w-6 text-primary fill-primary" />
        <h1 className="font-serif text-3xl font-bold text-foreground">My Wishlist</h1>
        <span className="text-muted-foreground bg-muted px-2 py-0.5 rounded-full text-sm font-medium">
          {wishlistProducts.length} items
        </span>
      </div>

      <ProductGrid products={wishlistProducts} />
    </div>
  );
}
