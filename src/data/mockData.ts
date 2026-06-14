import { Product } from "../hooks/useProducts";
import { Review } from "../hooks/useReviews";

export const initialProducts: Product[] = [
  {
    id: "p1",
    name: "Classic Chocolate Fudge Cake",
    category: "Cakes",
    price: 3500,
    originalPrice: 4000,
    discount: 12,
    description: "A rich, dense, and moist chocolate cake layered with creamy fudge frosting. Perfect for celebrations.",
    images: ["https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800"],
    stock: 15,
    rating: 4.8,
    reviewCount: 24,
    featured: true,
    tags: ["Chocolate", "Celebration", "Bestseller"]
  },
  {
    id: "p2",
    name: "Artisan Sourdough Loaf",
    category: "Bread",
    price: 850,
    description: "Handcrafted sourdough bread with a crispy crust and chewy interior. Fermented for 48 hours.",
    images: ["https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800"],
    stock: 20,
    rating: 4.9,
    reviewCount: 42,
    featured: true,
    tags: ["Vegan", "Fresh Daily"]
  },
  {
    id: "p3",
    name: "Butter Croissant",
    category: "Pastries",
    price: 450,
    description: "Flaky, buttery, and authentic French-style croissants baked fresh every morning.",
    images: ["https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800"],
    stock: 30,
    rating: 4.7,
    reviewCount: 56,
    featured: true,
    tags: ["Breakfast", "French"]
  },
  {
    id: "p4",
    name: "Chunky Chocolate Chip Cookies",
    category: "Cookies",
    price: 900,
    description: "A box of 6 large, chewy cookies loaded with Belgian dark chocolate chunks.",
    images: ["https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800"],
    stock: 25,
    rating: 4.6,
    reviewCount: 18,
    featured: false,
    tags: ["Snack", "Kids Favorite"]
  },
  {
    id: "p5",
    name: "Red Velvet Cupcake",
    category: "Cupcakes",
    price: 350,
    description: "Moist red velvet sponge topped with our signature cream cheese frosting.",
    images: ["https://images.unsplash.com/photo-1587668178277-295251f900ce?w=800"],
    stock: 40,
    rating: 4.5,
    reviewCount: 31,
    featured: false,
    tags: ["Dessert", "Mini"]
  },
  {
    id: "p6",
    name: "Assorted French Macarons",
    category: "Pastries",
    price: 1800,
    description: "A beautiful box of 6 delicate macarons in pistachio, raspberry, vanilla, chocolate, lemon, and rose flavors.",
    images: ["https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=800"],
    stock: 12,
    rating: 4.9,
    reviewCount: 15,
    featured: true,
    tags: ["Gift", "Premium"]
  },
  {
    id: "p7",
    name: "Blueberry Bran Muffin",
    category: "Cupcakes",
    price: 400,
    description: "Healthy and delicious bran muffins packed with fresh blueberries and topped with oats.",
    images: ["https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=800"],
    stock: 22,
    rating: 4.3,
    reviewCount: 9,
    featured: false,
    tags: ["Healthy", "Breakfast"]
  },
  {
    id: "p8",
    name: "Glazed Ring Donut",
    category: "Pastries",
    price: 250,
    description: "Classic yeast donut with a sweet vanilla glaze. Light and fluffy.",
    images: ["https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800"],
    stock: 50,
    rating: 4.8,
    reviewCount: 64,
    featured: false,
    tags: ["Classic", "Snack"]
  },
  {
    id: "p9",
    name: "New York Cheesecake",
    category: "Cakes",
    price: 3800,
    originalPrice: 4200,
    discount: 9,
    description: "Creamy, dense New York style cheesecake with a graham cracker crust and berry compote.",
    images: ["https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800"],
    stock: 8,
    rating: 5.0,
    reviewCount: 29,
    featured: true,
    tags: ["Premium", "Dessert"]
  },
  {
    id: "p10",
    name: "Fudge Walnut Brownie",
    category: "Pastries",
    price: 450,
    description: "Gooey, chocolatey brownies studded with roasted walnuts.",
    images: ["https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800"],
    stock: 35,
    rating: 4.7,
    reviewCount: 41,
    featured: false,
    tags: ["Chocolate", "Snack"]
  },
  {
    id: "p11",
    name: "Cinnamon Roll",
    category: "Pastries",
    price: 500,
    description: "Soft, warm cinnamon rolls generously topped with cream cheese icing.",
    images: ["https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=800"],
    stock: 18,
    rating: 4.6,
    reviewCount: 22,
    featured: true,
    tags: ["Warm", "Breakfast"]
  },
  {
    id: "p12",
    name: "Chocolate Eclair",
    category: "Pastries",
    price: 600,
    description: "Choux pastry filled with vanilla custard and topped with chocolate fondant.",
    images: ["https://images.unsplash.com/photo-1548365328-8c6db3220e4c?w=800"],
    stock: 10,
    rating: 4.8,
    reviewCount: 17,
    featured: false,
    tags: ["French", "Dessert"]
  }
];

export const initialCoupons = [
  { code: "WELCOME10", discount: 10, type: "percentage", active: true },
  { code: "JAMEEL20", discount: 20, type: "percentage", active: true },
  { code: "SAVE50", discount: 50, type: "fixed", active: true }
];

export const initialBanners = [
  {
    id: "b1",
    title: "Fresh From Our Oven",
    subtitle: "Artisan breads and pastries baked daily.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1600",
    active: true
  },
  {
    id: "b2",
    title: "Weekend Special",
    subtitle: "Get 20% off on all cakes with code JAMEEL20.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1600",
    active: true
  }
];

export const initialReviews: Review[] = [
  {
    id: "r1",
    productId: "p1",
    customerName: "Ayesha K.",
    rating: 5,
    comment: "Absolutely delicious! The chocolate was so rich and the cake was moist. Everyone loved it at the party.",
    approved: true,
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
  },
  {
    id: "r2",
    productId: "p3",
    customerName: "Usman A.",
    rating: 5,
    comment: "Best croissants in the city. Just like the ones I had in Paris.",
    approved: true,
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString()
  },
  {
    id: "r3",
    productId: "p9",
    customerName: "Sara M.",
    rating: 4,
    comment: "Very creamy and rich. A bit pricey but worth it for a special occasion.",
    approved: true,
    createdAt: new Date(Date.now() - 86400000 * 10).toISOString()
  }
];
