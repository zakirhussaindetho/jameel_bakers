import { useLocalStorage } from "./useLocalStorage";
import { Product } from "./useProducts";

export interface CartItem {
  productId: string;
  quantity: number;
}

export function useCart() {
  const [cart, setCart] = useLocalStorage<CartItem[]>("jb_cart", []);

  const addToCart = (productId: string, quantity: number = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { productId, quantity }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) return removeFromCart(productId);
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const getCartTotal = (products: Product[]) => {
    return cart.reduce((total, item) => {
      const product = products.find((p) => p.id === item.productId);
      return total + (product?.price || 0) * item.quantity;
    }, 0);
  };

  return { cart, addToCart, removeFromCart, updateQuantity, clearCart, getCartTotal };
}
