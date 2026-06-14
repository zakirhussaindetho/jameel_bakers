import { useState } from "react";
import { AdminLayout } from "./AdminLayout";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Edit, Trash2 } from "lucide-react";
import { toast } from "sonner";

export function AdminBanners() {
  const [banners, setBanners] = useLocalStorage<any[]>("jb_banners", []);
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const defaultForm = { title: "", subtitle: "", image: "", active: true };
  const [formData, setFormData] = useState(defaultForm);

  const handleOpenDialog = (banner?: any) => {
    if (banner) {
      setEditingId(banner.id);
      setFormData(banner);
    } else {
      setEditingId(null);
      setFormData(defaultForm);
    }
    setIsOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      setBanners(banners.map(b => b.id === editingId ? { ...formData, id: editingId } : b));
      toast.success("Banner updated");
    } else {
      setBanners([...banners, { ...formData, id: `b${Date.now()}` }]);
      toast.success("Banner added");
    }
    setIsOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm("Delete this banner?")) {
      setBanners(banners.filter(b => b.id !== id));
      toast.success("Banner deleted");
    }
  };

  const toggleActive = (id: string) => {
    setBanners(banners.map(b => b.id === id ? { ...b, active: !b.active } : b));
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Hero Banners</h1>
        
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => handleOpenDialog()}>
              <Plus className="mr-2 h-4 w-4" /> Add Banner
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>{editingId ? "Edit Banner" : "Add Banner"}</DialogTitle></DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label>Headline</Label>
                <Input value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
              </div>
              <div className="space-y-2">
                <Label>Subtitle</Label>
                <Input value={formData.subtitle} onChange={e => setFormData({...formData, subtitle: e.target.value})} required />
              </div>
              <div className="space-y-2">
                <Label>Image URL (Landscape recommended)</Label>
                <Input value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} required />
                {formData.image && <img src={formData.image} alt="Preview" className="mt-2 h-32 w-full object-cover rounded-md" />}
              </div>
              <div className="flex items-center justify-between border p-3 rounded-md">
                <Label>Active (Show on homepage)</Label>
                <Switch checked={formData.active} onCheckedChange={v => setFormData({...formData, active: v})} />
              </div>
              <Button type="submit" className="w-full">Save Banner</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {banners.map(banner => (
          <div key={banner.id} className={`bg-card border rounded-lg overflow-hidden flex flex-col ${!banner.active ? 'opacity-60' : ''}`}>
            <div className="h-48 relative">
              <img src={banner.image} className="w-full h-full object-cover" alt={banner.title} />
              <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center p-4 text-center text-white">
                <h3 className="font-serif text-2xl font-bold">{banner.title}</h3>
                <p className="text-sm opacity-90">{banner.subtitle}</p>
              </div>
            </div>
            <div className="p-4 flex justify-between items-center bg-muted/30">
              <div className="flex items-center gap-2">
                <Switch checked={banner.active} onCheckedChange={() => toggleActive(banner.id)} />
                <span className="text-sm font-medium">{banner.active ? 'Active' : 'Inactive'}</span>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="icon" onClick={() => handleOpenDialog(banner)}><Edit className="h-4 w-4" /></Button>
                <Button variant="destructive" size="icon" onClick={() => handleDelete(banner.id)}><Trash2 className="h-4 w-4" /></Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
