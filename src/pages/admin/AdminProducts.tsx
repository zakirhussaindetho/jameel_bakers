import { useState } from "react";
import { AdminLayout } from "./AdminLayout";
import { useProducts, Product } from "@/hooks/useProducts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Edit, Plus, Trash2, Image as ImageIcon } from "lucide-react";
import { toast } from "sonner";

export function AdminProducts() {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const defaultForm: Partial<Product> = {
    name: "",
    category: "Cakes",
    price: 0,
    description: "",
    images: [""],
    stock: 10,
    featured: false,
    tags: []
  };
  
  const [formData, setFormData] = useState<Partial<Product>>(defaultForm);

  const handleOpenDialog = (product?: Product) => {
    if (product) {
      setEditingId(product.id);
      setFormData(product);
    } else {
      setEditingId(null);
      setFormData(defaultForm);
    }
    setIsOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingId) {
      updateProduct(editingId, formData);
      toast.success("Product updated successfully");
    } else {
      const newProduct: Product = {
        ...formData as Product,
        id: `p${Date.now()}`,
        rating: 0,
        reviewCount: 0,
        images: formData.images?.[0] ? formData.images : ["https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800"]
      };
      addProduct(newProduct);
      toast.success("Product added successfully");
    }
    
    setIsOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      deleteProduct(id);
      toast.success("Product deleted");
    }
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Products</h1>
        
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => handleOpenDialog()}>
              <Plus className="mr-2 h-4 w-4" /> Add Product
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingId ? "Edit Product" : "Add New Product"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 pt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Name</Label>
                  <Input 
                    value={formData.name} 
                    onChange={e => setFormData({...formData, name: e.target.value})} 
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select 
                    value={formData.category} 
                    onValueChange={v => setFormData({...formData, category: v})}
                  >
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Cakes">Cakes</SelectItem>
                      <SelectItem value="Bread">Bread</SelectItem>
                      <SelectItem value="Pastries">Pastries</SelectItem>
                      <SelectItem value="Cookies">Cookies</SelectItem>
                      <SelectItem value="Cupcakes">Cupcakes</SelectItem>
                      <SelectItem value="Seasonal">Seasonal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Price (Rs)</Label>
                  <Input 
                    type="number" 
                    value={formData.price} 
                    onChange={e => setFormData({...formData, price: Number(e.target.value)})} 
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <Label>Original Price (Rs) - Optional</Label>
                  <Input 
                    type="number" 
                    value={formData.originalPrice || ""} 
                    onChange={e => setFormData({...formData, originalPrice: e.target.value ? Number(e.target.value) : undefined})} 
                  />
                </div>
                <div className="space-y-2">
                  <Label>Stock</Label>
                  <Input 
                    type="number" 
                    value={formData.stock} 
                    onChange={e => setFormData({...formData, stock: Number(e.target.value)})} 
                    required 
                  />
                </div>
                <div className="space-y-2 flex items-center justify-between border rounded-md p-3">
                  <Label>Featured</Label>
                  <Switch 
                    checked={formData.featured} 
                    onCheckedChange={v => setFormData({...formData, featured: v})} 
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Image URL</Label>
                <Input 
                  value={formData.images?.[0] || ""} 
                  onChange={e => setFormData({...formData, images: [e.target.value]})} 
                  placeholder="https://..."
                  required
                />
                {formData.images?.[0] && (
                  <div className="mt-2 h-32 w-32 rounded-md overflow-hidden bg-muted">
                    <img src={formData.images[0]} alt="Preview" className="h-full w-full object-cover" />
                  </div>
                )}
              </div>
              
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea 
                  value={formData.description} 
                  onChange={e => setFormData({...formData, description: e.target.value})} 
                  required 
                />
              </div>
              
              <div className="flex justify-end gap-2 pt-4">
                <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
                <Button type="submit">Save Product</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-card border rounded-lg overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-muted text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium w-16">Image</th>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Price</th>
              <th className="px-4 py-3 font-medium">Stock</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-muted/50">
                <td className="px-4 py-3">
                  <div className="h-10 w-10 rounded overflow-hidden bg-muted">
                    {product.images[0] ? (
                      <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover" />
                    ) : (
                      <ImageIcon className="h-full w-full p-2 text-muted-foreground" />
                    )}
                  </div>
                </td>
                <td className="px-4 py-3 font-medium">{product.name}</td>
                <td className="px-4 py-3">
                  <span className="bg-secondary px-2 py-1 rounded-md text-xs">{product.category}</span>
                </td>
                <td className="px-4 py-3">Rs. {product.price}</td>
                <td className="px-4 py-3">
                  <span className={product.stock < 5 ? "text-destructive font-medium" : ""}>
                    {product.stock}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <Button variant="ghost" size="icon" onClick={() => handleOpenDialog(product)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => handleDelete(product.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                  No products found. Add one to get started.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
