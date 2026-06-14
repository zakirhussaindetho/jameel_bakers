import { AdminLayout } from "./AdminLayout";
import { useOrders } from "@/hooks/useOrders";
import { Card, CardContent } from "@/components/ui/card";

export function AdminCustomers() {
  const { orders } = useOrders();

  // Aggregate unique customers
  const customersMap = orders.reduce((acc, order) => {
    if (!acc[order.email]) {
      acc[order.email] = {
        name: order.fullName,
        email: order.email,
        mobile: order.mobile,
        city: order.city,
        totalOrders: 0,
        totalSpent: 0,
        lastOrder: order.createdAt
      };
    }
    
    acc[order.email].totalOrders += 1;
    acc[order.email].totalSpent += order.totalAmount;
    
    if (new Date(order.createdAt) > new Date(acc[order.email].lastOrder)) {
      acc[order.email].lastOrder = order.createdAt;
    }
    
    return acc;
  }, {} as Record<string, any>);

  const customers = Object.values(customersMap).sort((a, b) => b.totalSpent - a.totalSpent);

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Customers</h1>
        <p className="text-muted-foreground mt-1">Showing {customers.length} unique customers</p>
      </div>

      <div className="bg-card border rounded-lg overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-muted text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Contact</th>
              <th className="px-4 py-3 font-medium">Location</th>
              <th className="px-4 py-3 font-medium text-center">Orders</th>
              <th className="px-4 py-3 font-medium text-right">Total Spent</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {customers.map((customer, i) => (
              <tr key={i} className="hover:bg-muted/50">
                <td className="px-4 py-4 font-medium">{customer.name}</td>
                <td className="px-4 py-4 text-muted-foreground">
                  <div>{customer.email}</div>
                  <div className="text-xs">{customer.mobile}</div>
                </td>
                <td className="px-4 py-4">{customer.city}</td>
                <td className="px-4 py-4 text-center">
                  <span className="bg-secondary px-2 py-1 rounded-full text-xs font-medium">
                    {customer.totalOrders}
                  </span>
                </td>
                <td className="px-4 py-4 text-right font-bold text-primary">
                  Rs. {customer.totalSpent.toLocaleString()}
                </td>
              </tr>
            ))}
            {customers.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">
                  No customers found yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
