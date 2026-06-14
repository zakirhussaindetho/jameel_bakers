import { useLocalStorage } from "./useLocalStorage";

export function useWishlist() {
  const [wishlist, setWishlist] = useLocalStorage<string[]>("jb_wishlist", []);

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  return { wishlist, toggleWishlist, isInWishlist };
}
