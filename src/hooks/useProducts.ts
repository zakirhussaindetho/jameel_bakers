import { useLocalStorage } from "./useLocalStorage";

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  description: string;
  images: string[];
  stock: number;
  rating: number;
  reviewCount: number;
  featured: boolean;
  tags: string[];
}

export function useProducts() {
  const [products, setProducts] = useLocalStorage<Product[]>("jb_products", []);

  const addProduct = (product: Product) => setProducts([...products, product]);
  const updateProduct = (id: string, data: Partial<Product>) =>
    setProducts(products.map((p) => (p.id === id ? { ...p, ...data } : p)));
  const deleteProduct = (id: string) =>
    setProducts(products.filter((p) => p.id !== id));

  return { products, setProducts, addProduct, updateProduct, deleteProduct };
}
