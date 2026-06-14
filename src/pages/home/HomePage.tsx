import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Star } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { useProducts } from "@/hooks/useProducts";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useReviews } from "@/hooks/useReviews";
import { Button } from "@/components/ui/button";
import { ProductGrid } from "@/components/products/ProductGrid";
import { initialProducts, initialBanners, initialCoupons, initialReviews } from "@/data/mockData";

export function HomePage() {
  const { products, setProducts } = useProducts();
  const [banners, setBanners] = useLocalStorage("jb_banners", []);
  const [coupons, setCoupons] = useLocalStorage("jb_coupons", []);
  const { reviews, addReview } = useReviews();
  const [initialized, setInitialized] = useLocalStorage("jb_initialized", false);

  // Initialize data on first load
  if (!initialized) {
    setProducts(initialProducts);
    setBanners(initialBanners);
    setCoupons(initialCoupons);
    initialReviews.forEach(addReview);
    setInitialized(true);
  }

  const activeBanners = banners.filter((b: any) => b.active);
  const featuredProducts = products.filter(p => p.featured).slice(0, 4);
  const activeReviews = reviews.filter(r => r.approved).slice(0, 5);

  const [emblaRef] = useEmblaCarousel({ loop: true });
  const [reviewsEmblaRef] = useEmblaCarousel({ loop: true, align: "center" });

  const categories = [
    { name: "Cakes", icon: "🎂" },
    { name: "Bread", icon: "🥖" },
    { name: "Pastries", icon: "🥐" },
    { name: "Cookies", icon: "🍪" },
    { name: "Cupcakes", icon: "🧁" },
    { name: "Seasonal", icon: "🍁" }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full h-[70vh] bg-muted overflow-hidden">
        <div className="absolute inset-0 z-0 overflow-hidden" ref={emblaRef}>
          <div className="flex h-full">
            {activeBanners.map((banner: any) => (
              <div key={banner.id} className="relative flex-[0_0_100%] min-w-0 h-full">
                <img src={banner.image} alt={banner.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-4">
                  <h1 className="font-serif text-5xl md:text-7xl font-bold mb-4">{banner.title}</h1>
                  <p className="text-xl md:text-2xl mb-8 max-w-2xl text-white/90">{banner.subtitle}</p>
                  <div className="flex gap-4">
                    <Link href="/products">
                      <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8">
                        Shop Now
                      </Button>
                    </Link>
                    <Link href="/products?featured=true">
                      <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/20 text-lg px-8">
                        View Menu
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex overflow-x-auto pb-4 gap-4 scrollbar-hide no-scrollbar -mx-4 px-4">
            {categories.map((cat) => (
              <Link key={cat.name} href={`/products?category=${cat.name}`}>
                <Button variant="outline" className="rounded-full px-6 py-6 h-auto whitespace-nowrap border-primary/20 hover:border-primary hover:bg-primary/5">
                  <span className="text-lg font-medium">{cat.name}</span>
                </Button>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="font-serif text-3xl font-bold text-foreground mb-2">Featured Creations</h2>
              <p className="text-muted-foreground">Our most loved artisan bakes.</p>
            </div>
            <Link href="/products?featured=true">
              <Button variant="ghost" className="hidden sm:flex items-center gap-2">
                View All <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          
          <ProductGrid products={featuredProducts} />
          
          <div className="mt-8 text-center sm:hidden">
            <Link href="/products?featured=true">
              <Button variant="outline" className="w-full">
                View All Featured
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Discount Banner */}
      <section className="py-20 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">Weekend Special Offer</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">Enjoy 20% off on our signature cakes this weekend. Treat yourself and your loved ones.</p>
          <div className="inline-flex items-center bg-white/20 rounded-lg p-1 pr-6 backdrop-blur-sm">
            <div className="bg-white text-primary font-mono font-bold px-4 py-2 rounded-md mr-4">JAMEEL20</div>
            <span className="font-medium text-lg">Use code at checkout</span>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-2">Loved by Our Customers</h2>
            <p className="text-muted-foreground">Don't just take our word for it.</p>
          </div>

          <div className="overflow-hidden" ref={reviewsEmblaRef}>
            <div className="flex gap-6 py-4">
              {activeReviews.map((review) => (
                <div key={review.id} className="flex-[0_0_100%] sm:flex-[0_0_50%] md:flex-[0_0_33.33%] min-w-0">
                  <div className="bg-card border p-6 rounded-2xl shadow-sm h-full flex flex-col">
                    <div className="flex text-amber-500 mb-4">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-muted-foreground italic mb-6 flex-1">"{review.comment}"</p>
                    <div className="font-medium text-foreground">{review.customerName}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
