import {
  DollarSign,
  ShoppingCart,
  AlertTriangle,
  TrendingUp,
  Package,
  Users,
  Plus,
  FileText,
  BarChart3,
} from "lucide-react";
import { StatCard } from "@/components/common/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/common/StatusBadge";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { useNavigate } from "react-router-dom";

const revenueData = [
  { day: "Mon", revenue: 4200, lastWeek: 3800 },
  { day: "Tue", revenue: 5100, lastWeek: 4200 },
  { day: "Wed", revenue: 3900, lastWeek: 4500 },
  { day: "Thu", revenue: 6300, lastWeek: 5100 },
  { day: "Fri", revenue: 7200, lastWeek: 5800 },
  { day: "Sat", revenue: 8100, lastWeek: 6900 },
  { day: "Sun", revenue: 5400, lastWeek: 4800 },
];

const categoryData = [
  { name: "Shirts", sales: 340 },
  { name: "Pants", sales: 280 },
  { name: "Sarees", sales: 220 },
  { name: "Fabrics", sales: 190 },
  { name: "Accessories", sales: 120 },
];

const recentSales = [
  { id: "INV-001", customer: "Rahul Sharma", amount: "₹12,450", status: "Paid", type: "success" as const },
  { id: "INV-002", customer: "Priya Patel", amount: "₹8,200", status: "Pending", type: "warning" as const },
  { id: "INV-003", customer: "Amit Kumar", amount: "₹24,800", status: "Paid", type: "success" as const },
  { id: "INV-004", customer: "Sneha Reddy", amount: "₹6,100", status: "Overdue", type: "danger" as const },
  { id: "INV-005", customer: "Vikram Singh", amount: "₹15,750", status: "Paid", type: "success" as const },
];

const stockAlerts = [
  { product: "Cotton Fabric (White)", stock: 5, reorder: 50, severity: "danger" as const },
  { product: "Silk Saree (Red)", stock: 12, reorder: 30, severity: "warning" as const },
  { product: "Denim Jeans (32)", stock: 8, reorder: 25, severity: "warning" as const },
  { product: "Linen Shirt (M)", stock: 3, reorder: 40, severity: "danger" as const },
];

export default function DashboardPage() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-sm text-muted-foreground">Welcome back! Here's your business overview.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => navigate("/reports")}>
            <BarChart3 className="mr-2 h-4 w-4" /> Reports
          </Button>
          <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90" onClick={() => navigate("/sales")}>
            <Plus className="mr-2 h-4 w-4" /> New Sale
          </Button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Today's Revenue" value="₹42,500" change="+12.5% from yesterday" changeType="positive" icon={DollarSign} />
        <StatCard title="Total Sales" value="156" change="+8 orders today" changeType="positive" icon={ShoppingCart} />
        <StatCard title="Low Stock Items" value="14" change="4 critical items" changeType="negative" icon={AlertTriangle} iconColor="bg-warning/10" />
        <StatCard title="Pending Payments" value="₹1,24,800" change="12 invoices pending" changeType="neutral" icon={TrendingUp} />
      </div>

      {/* Charts Row */}
      <div className="grid gap-4 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Revenue Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(172, 66%, 40%)" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="hsl(172, 66%, 40%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 89%)" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="hsl(220, 10%, 46%)" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(220, 10%, 46%)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(0, 0%, 100%)",
                    border: "1px solid hsl(220, 13%, 89%)",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Area type="monotone" dataKey="revenue" stroke="hsl(172, 66%, 40%)" fill="url(#revenueGrad)" strokeWidth={2} />
                <Area type="monotone" dataKey="lastWeek" stroke="hsl(220, 50%, 15%)" fill="none" strokeWidth={1.5} strokeDasharray="4 4" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Sales by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 89%)" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="hsl(220, 10%, 46%)" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(220, 10%, 46%)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(0, 0%, 100%)",
                    border: "1px solid hsl(220, 13%, 89%)",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="sales" fill="hsl(172, 66%, 40%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Recent Sales */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-semibold">Recent Sales</CardTitle>
            <Button variant="ghost" size="sm" onClick={() => navigate("/sales")}>View all</Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentSales.map((sale) => (
                <div key={sale.id} className="flex items-center justify-between rounded-md border border-border p-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-md bg-secondary">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{sale.customer}</p>
                      <p className="text-xs text-muted-foreground">{sale.id}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold">{sale.amount}</span>
                    <StatusBadge status={sale.status} type={sale.type} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Stock Alerts */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-semibold">Stock Alerts</CardTitle>
            <Button variant="ghost" size="sm" onClick={() => navigate("/inventory")}>View all</Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {stockAlerts.map((item) => (
                <div key={item.product} className="flex items-center justify-between rounded-md border border-border p-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-md bg-secondary">
                      <Package className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{item.product}</p>
                      <p className="text-xs text-muted-foreground">Reorder at {item.reorder} units</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold">{item.stock} left</span>
                    <StatusBadge
                      status={item.severity === "danger" ? "Critical" : "Low"}
                      type={item.severity}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm" className="w-full" onClick={() => navigate("/products")}>
                <Package className="mr-2 h-3 w-3" /> Add Product
              </Button>
              <Button variant="outline" size="sm" className="w-full" onClick={() => navigate("/customers")}>
                <Users className="mr-2 h-3 w-3" /> Add Customer
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
