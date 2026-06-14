import { Link, useLocation } from "wouter";
import { LayoutDashboard, Package, ShoppingCart, Users, Star, Image, Tag, LogOut, PackageSearch } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AdminSidebar() {
  const [location] = useLocation();

  const links = [
    { name: "Dashboard", path: "/admin", icon: <LayoutDashboard className="mr-2 h-4 w-4" /> },
    { name: "Orders", path: "/admin/orders", icon: <ShoppingCart className="mr-2 h-4 w-4" /> },
    { name: "Products", path: "/admin/products", icon: <Package className="mr-2 h-4 w-4" /> },
    { name: "Inventory", path: "/admin/inventory", icon: <PackageSearch className="mr-2 h-4 w-4" /> },
    { name: "Customers", path: "/admin/customers", icon: <Users className="mr-2 h-4 w-4" /> },
    { name: "Reviews", path: "/admin/reviews", icon: <Star className="mr-2 h-4 w-4" /> },
    { name: "Banners", path: "/admin/banners", icon: <Image className="mr-2 h-4 w-4" /> },
    { name: "Coupons", path: "/admin/coupons", icon: <Tag className="mr-2 h-4 w-4" /> },
  ];

  return (
    <div className="w-64 bg-card border-r min-h-screen p-4 flex flex-col">
      <div className="mb-8 px-4">
        <h2 className="font-serif text-2xl font-bold text-primary">Jameel Admin</h2>
      </div>
      
      <nav className="flex-1 space-y-1">
        {links.map((link) => {
          const isActive = location === link.path;
          return (
            <Link key={link.path} href={link.path}>
              <Button
                variant={isActive ? "secondary" : "ghost"}
                className={`w-full justify-start ${isActive ? "bg-primary/10 text-primary hover:bg-primary/20" : ""}`}
              >
                {link.icon}
                {link.name}
              </Button>
            </Link>
          );
        })}
      </nav>
      
      <div className="pt-4 border-t mt-auto">
        <Link href="/">
          <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-foreground">
            <LogOut className="mr-2 h-4 w-4" />
            Back to Store
          </Button>
        </Link>
      </div>
    </div>
  );
}
