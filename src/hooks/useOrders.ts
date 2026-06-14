import { useLocalStorage } from "./useLocalStorage";

export interface Order {
  id: string;
  fullName: string;
  fatherName: string;
  mobile: string;
  whatsapp: string;
  email: string;
  cnic: string;
  gender: string;
  city: string;
  district: string;
  address: string;
  postalCode: string;
  productName?: string;
  productId?: string;
  quantity?: number;
  items?: { productId: string; productName: string; quantity: number; price: number }[];
  price?: number;
  totalAmount: number;
  paymentMethod: string;
  couponCode?: string;
  discount?: number;
  notes?: string;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  createdAt: string;
}

export function useOrders() {
  const [orders, setOrders] = useLocalStorage<Order[]>("jb_orders", []);

  const addOrder = (order: Order) => setOrders([order, ...orders]);
  
  const updateOrderStatus = (id: string, status: Order["status"]) =>
    setOrders(
      orders.map((o) => (o.id === id ? { ...o, status } : o))
    );

  const getOrderById = (id: string) => orders.find((o) => o.id === id);

  return { orders, addOrder, updateOrderStatus, getOrderById };
}
