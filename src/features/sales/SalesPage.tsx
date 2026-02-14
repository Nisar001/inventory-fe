import { ShoppingCart, Plus, Search, Filter, Download, DollarSign, TrendingUp, Clock } from "lucide-react";
import { StatCard } from "@/components/common/StatCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { StatusBadge } from "@/components/common/StatusBadge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { useState } from "react";

const sales = [
  { id: "INV-2024-001", date: "2024-02-14", customer: "Rahul Sharma", items: 5, total: 12450, payment: "Paid", method: "UPI" },
  { id: "INV-2024-002", date: "2024-02-14", customer: "Priya Patel", items: 3, total: 8200, payment: "Pending", method: "Credit" },
  { id: "INV-2024-003", date: "2024-02-13", customer: "Amit Kumar", items: 8, total: 24800, payment: "Paid", method: "Cash" },
  { id: "INV-2024-004", date: "2024-02-13", customer: "Sneha Reddy", items: 2, total: 6100, payment: "Overdue", method: "Cheque" },
  { id: "INV-2024-005", date: "2024-02-12", customer: "Vikram Singh", items: 12, total: 15750, payment: "Paid", method: "Card" },
  { id: "INV-2024-006", date: "2024-02-12", customer: "Meera Joshi", items: 4, total: 9400, payment: "Partial", method: "UPI" },
  { id: "INV-2024-007", date: "2024-02-11", customer: "Karan Mehta", items: 6, total: 18600, payment: "Paid", method: "Cash" },
];

const paymentType: Record<string, "success" | "warning" | "danger" | "info"> = {
  Paid: "success",
  Pending: "warning",
  Overdue: "danger",
  Partial: "info",
};

export default function SalesPage() {
  const [search, setSearch] = useState("");
  const filtered = sales.filter((s) =>
    s.customer.toLowerCase().includes(search.toLowerCase()) || s.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Sales</h1>
          <p className="text-sm text-muted-foreground">Manage your sales and invoices</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><Download className="mr-2 h-4 w-4" /> Export</Button>
          <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Plus className="mr-2 h-4 w-4" /> New Sale
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Sales" value="₹95,300" change="+18% this month" changeType="positive" icon={DollarSign} />
        <StatCard title="Orders Today" value="12" change="+3 from yesterday" changeType="positive" icon={ShoppingCart} />
        <StatCard title="Avg Order Value" value="₹13,614" change="+5.2%" changeType="positive" icon={TrendingUp} />
        <StatCard title="Pending Payment" value="₹14,300" change="3 invoices" changeType="neutral" icon={Clock} />
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search sales..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <Button variant="outline" size="icon"><Filter className="h-4 w-4" /></Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead className="hidden sm:table-cell">Date</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead className="text-right hidden md:table-cell">Items</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead className="hidden sm:table-cell">Method</TableHead>
                <TableHead className="text-center">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((sale) => (
                <TableRow key={sale.id} className="cursor-pointer hover:bg-muted/50">
                  <TableCell className="font-mono text-sm font-medium">{sale.id}</TableCell>
                  <TableCell className="hidden sm:table-cell text-sm text-muted-foreground">{sale.date}</TableCell>
                  <TableCell className="text-sm font-medium">{sale.customer}</TableCell>
                  <TableCell className="text-right hidden md:table-cell text-sm">{sale.items}</TableCell>
                  <TableCell className="text-right text-sm font-semibold">₹{sale.total.toLocaleString()}</TableCell>
                  <TableCell className="hidden sm:table-cell text-sm text-muted-foreground">{sale.method}</TableCell>
                  <TableCell className="text-center">
                    <StatusBadge status={sale.payment} type={paymentType[sale.payment]} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
