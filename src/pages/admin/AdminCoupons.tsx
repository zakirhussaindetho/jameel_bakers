import { useState } from "react";
import { AdminLayout } from "./AdminLayout";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Trash2, Tag } from "lucide-react";
import { toast } from "sonner";

export function AdminCoupons() {
  const [coupons, setCoupons] = useLocalStorage<any[]>("jb_coupons", []);
  const [isOpen, setIsOpen] = useState(false);
  
  const defaultForm = { code: "", discount: 10, type: "percentage", active: true };
  const [formData, setFormData] = useState(defaultForm);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (coupons.some(c => c.code.toUpperCase() === formData.code.toUpperCase())) {
      return toast.error("Coupon code already exists");
    }
    setCoupons([...coupons, { ...formData, code: formData.code.toUpperCase() }]);
    toast.success("Coupon added");
    setIsOpen(false);
    setFormData(defaultForm);
  };

  const handleDelete = (code: string) => {
    if (confirm("Delete this coupon?")) {
      setCoupons(coupons.filter(c => c.code !== code));
      toast.success("Coupon deleted");
    }
  };

  const toggleActive = (code: string) => {
    setCoupons(coupons.map(c => c.code === code ? { ...c, active: !c.active } : c));
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Discount Coupons</h1>
        
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" /> Add Coupon
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Create New Coupon</DialogTitle></DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label>Code (e.g. SUMMER20)</Label>
                <Input value={formData.code} onChange={e => setFormData({...formData, code: e.target.value})} required className="uppercase" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Discount Value</Label>
                  <Input type="number" value={formData.discount} onChange={e => setFormData({...formData, discount: Number(e.target.value)})} required />
                </div>
                <div className="space-y-2">
                  <Label>Type</Label>
                  <Select value={formData.type} onValueChange={v => setFormData({...formData, type: v})}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="percentage">% Percentage</SelectItem>
                      <SelectItem value="fixed">Rs Fixed Amount</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button type="submit" className="w-full">Save Coupon</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-card border rounded-lg overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-muted text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium">Code</th>
              <th className="px-4 py-3 font-medium">Discount</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {coupons.map((coupon) => (
              <tr key={coupon.code} className={`hover:bg-muted/50 ${!coupon.active ? 'opacity-60' : ''}`}>
                <td className="px-4 py-4 font-mono font-bold text-primary flex items-center gap-2">
                  <Tag className="h-4 w-4" /> {coupon.code}
                </td>
                <td className="px-4 py-4">
                  {coupon.type === 'percentage' ? `${coupon.discount}% OFF` : `Rs. ${coupon.discount} OFF`}
                </td>
                <td className="px-4 py-4">
                  <Switch checked={coupon.active} onCheckedChange={() => toggleActive(coupon.code)} />
                </td>
                <td className="px-4 py-4 text-right">
                  <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10" onClick={() => handleDelete(coupon.code)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </td>
              </tr>
            ))}
            {coupons.length === 0 && (
              <tr><td colSpan={4} className="p-8 text-center text-muted-foreground">No coupons created.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
