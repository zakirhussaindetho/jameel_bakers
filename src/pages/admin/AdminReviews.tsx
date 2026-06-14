import { AdminLayout } from "./AdminLayout";
import { useReviews } from "@/hooks/useReviews";
import { useProducts } from "@/hooks/useProducts";
import { StarRating } from "@/components/products/StarRating";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { Check, X } from "lucide-react";

export function AdminReviews() {
  const { reviews, toggleApproval } = useReviews();
  const { products } = useProducts();

  const handleToggle = (id: string, currentStatus: boolean) => {
    toggleApproval(id);
    toast.success(currentStatus ? "Review hidden" : "Review approved and visible");
  };

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Reviews Management</h1>
        <p className="text-muted-foreground mt-1">Approve reviews before they appear on the site</p>
      </div>

      <div className="space-y-4">
        {reviews.length === 0 ? (
          <div className="bg-card border rounded-lg p-8 text-center text-muted-foreground">
            No reviews submitted yet.
          </div>
        ) : (
          reviews.map(review => {
            const product = products.find(p => p.id === review.productId);
            
            return (
              <div key={review.id} className="bg-card border rounded-lg p-6 shadow-sm flex flex-col md:flex-row gap-6 items-start md:items-center">
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{review.customerName}</span>
                    <span className="text-muted-foreground text-sm">•</span>
                    <span className="text-muted-foreground text-sm">{new Date(review.createdAt).toLocaleDateString()}</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <StarRating rating={review.rating} />
                    <span className="text-sm font-medium bg-muted px-2 py-0.5 rounded ml-2">
                      {product?.name || "Unknown Product"}
                    </span>
                  </div>
                  
                  <p className="text-foreground italic">"{review.comment}"</p>
                </div>
                
                <div className="flex items-center gap-3 bg-muted/50 p-3 rounded-lg self-stretch md:self-auto">
                  <span className={`text-sm font-medium ${review.approved ? 'text-green-600' : 'text-amber-600'}`}>
                    {review.approved ? 'Approved' : 'Pending'}
                  </span>
                  <Switch 
                    checked={review.approved}
                    onCheckedChange={() => handleToggle(review.id, review.approved)}
                  />
                </div>
              </div>
            );
          })
        )}
      </div>
    </AdminLayout>
  );
}
