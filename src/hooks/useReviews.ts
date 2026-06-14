import { useLocalStorage } from "./useLocalStorage";

export interface Review {
  id: string;
  productId: string;
  customerName: string;
  rating: number;
  comment: string;
  approved: boolean;
  createdAt: string;
}

export function useReviews() {
  const [reviews, setReviews] = useLocalStorage<Review[]>("jb_reviews", []);

  const addReview = (review: Review) => setReviews([review, ...reviews]);
  
  const toggleApproval = (id: string) =>
    setReviews(
      reviews.map((r) =>
        r.id === id ? { ...r, approved: !r.approved } : r
      )
    );

  const getProductReviews = (productId: string, onlyApproved = true) =>
    reviews.filter(
      (r) => r.productId === productId && (!onlyApproved || r.approved)
    );

  return { reviews, addReview, toggleApproval, getProductReviews };
}
