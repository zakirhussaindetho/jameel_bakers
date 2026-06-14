import { useState, useMemo } from "react";
import { useLocation } from "wouter";
import { useProducts } from "@/hooks/useProducts";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ProductGrid } from "@/components/products/ProductGrid";
import { Search, SlidersHorizontal } from "lucide-react";

export function ProductsPage() {
  const { products } = useProducts();
  const [searchParams] = useState(() => new URLSearchParams(window.location.search));
  
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "All");
  
  const categories = ["All", "Cakes", "Bread", "Pastries", "Cookies", "Cupcakes", "Seasonal"];
  
  const isFeaturedOnly = searchParams.get("featured") === "true";

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           product.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      const matchesFeatured = !isFeaturedOnly || product.featured;
      
      return matchesSearch && matchesCategory && matchesFeatured;
    });
  }, [products, searchQuery, selectedCategory, isFeaturedOnly]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-foreground">
            {isFeaturedOnly ? "Featured Creations" : "Our Menu"}
          </h1>
          <p className="text-muted-foreground mt-1">
            {isFeaturedOnly 
              ? "The finest artisan bakes curated just for you." 
              : "Explore our wide range of freshly baked goods."}
          </p>
        </div>

        <div className="w-full md:w-auto flex items-center gap-2">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              type="search" 
              placeholder="Search products..." 
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      {!isFeaturedOnly && (
        <div className="flex overflow-x-auto pb-4 gap-2 mb-8 scrollbar-hide">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className="rounded-full whitespace-nowrap"
            >
              {category}
            </Button>
          ))}
        </div>
      )}

      <ProductGrid 
        products={filteredProducts} 
        emptyMessage={
          searchQuery 
            ? `No products found matching "${searchQuery}"` 
            : "No products available in this category."
        } 
      />
    </div>
  );
}
