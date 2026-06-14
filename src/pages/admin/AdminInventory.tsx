import { useState } from "react";
import { AdminLayout } from "./AdminLayout";
import { useProducts } from "@/hooks/useProducts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AlertCircle, Check } from "lucide-react";
import { toast } from "sonner";

export function AdminInventory() {
  const { products, updateProduct } = useProducts();
  const [editingStock, setEditingStock] = useState<Record<string, number>>({});

  const handleStockChange = (id: string, val: string) => {
    setEditingStock(prev => ({ ...prev, [id]: parseInt(val) || 0 }));
  };

  const saveStock = (id: string) => {
    if (editingStock[id] !== undefined) {
      updateProduct(id, { stock: editingStock[id] });
      toast.success("Stock updated");
      const newEditing = { ...editingStock };
      delete newEditing[id];
      setEditingStock(newEditing);
    }
  };

  // Sort: low stock first
  const sortedProducts = [...products].sort((a, b) => a.stock - b.stock);

  return (
    <AdminLayout>
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Inventory Management</h1>
          <p className="text-muted-foreground mt-1">Track and update stock levels</p>
        </div>
      </div>

      <div className="bg-card border rounded-lg overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-muted text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium">Product Name</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Current Stock</th>
              <th className="px-4 py-3 font-medium text-right w-48">Update Stock</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {sortedProducts.map((product) => {
              const isLowStock = product.stock < 5;
              const isEditing = editingStock[product.id] !== undefined;
              
              return (
                <tr key={product.id} className={`hover:bg-muted/50 ${isLowStock ? 'bg-red-50/50 dark:bg-red-950/10' : ''}`}>
                  <td className="px-4 py-3 font-medium">{product.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">{product.category}</td>
                  <td className="px-4 py-3">
                    {product.stock === 0 ? (
                      <span className="flex items-center gap-1 text-destructive font-medium text-xs bg-destructive/10 px-2 py-1 rounded-md w-fit">
                        <AlertCircle className="h-3 w-3" /> Out of Stock
                      </span>
                    ) : isLowStock ? (
                      <span className="flex items-center gap-1 text-amber-600 font-medium text-xs bg-amber-100 dark:bg-amber-900/30 px-2 py-1 rounded-md w-fit">
                        <AlertCircle className="h-3 w-3" /> Low Stock
                      </span>
                    ) : (
                      <span className="text-green-600 font-medium text-xs bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded-md w-fit">
                        In Stock
                      </span>
                    )}
                  </td>
                  <td className={`px-4 py-3 text-lg font-bold ${isLowStock ? 'text-destructive' : ''}`}>
                    {product.stock}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Input 
                        type="number" 
                        className="w-20 h-8 text-center"
                        value={isEditing ? editingStock[product.id] : product.stock}
                        onChange={(e) => handleStockChange(product.id, e.target.value)}
                      />
                      <Button 
                        size="sm" 
                        variant={isEditing ? "default" : "outline"}
                        disabled={!isEditing}
                        onClick={() => saveStock(product.id)}
                      >
                        <Check className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
