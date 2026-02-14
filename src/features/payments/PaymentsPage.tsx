import { CreditCard, Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useState } from "react";

const payments = [
  { id: "PAY-001", date: "2024-02-14", invoice: "INV-2024-001", customer: "Rahul Sharma", amount: 12450, method: "UPI", status: "Completed" },
  { id: "PAY-002", date: "2024-02-13", invoice: "INV-2024-003", customer: "Amit Kumar", amount: 24800, method: "Cash", status: "Completed" },
  { id: "PAY-003", date: "2024-02-12", invoice: "INV-2024-005", customer: "Vikram Singh", amount: 15750, method: "Card", status: "Completed" },
  { id: "PAY-004", date: "2024-02-11", invoice: "INV-2024-006", customer: "Meera Joshi", amount: 5000, method: "UPI", status: "Partial" },
];

const statusType: Record<string, "success" | "info"> = { Completed: "success", Partial: "info" };

export default function PaymentsPage() {
  const [search, setSearch] = useState("");
  const filtered = payments.filter((p) => p.customer.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Payments</h1>
        <p className="text-sm text-muted-foreground">Track all payment transactions</p>
      </div>
      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search payments..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <Button variant="outline" size="icon"><Filter className="h-4 w-4" /></Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Payment ID</TableHead>
                <TableHead className="hidden sm:table-cell">Date</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="hidden md:table-cell">Method</TableHead>
                <TableHead className="text-center">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="font-mono text-sm font-medium">{p.id}</TableCell>
                  <TableCell className="hidden sm:table-cell text-sm text-muted-foreground">{p.date}</TableCell>
                  <TableCell className="text-sm font-medium">{p.customer}</TableCell>
                  <TableCell className="text-right text-sm font-semibold">₹{p.amount.toLocaleString()}</TableCell>
                  <TableCell className="hidden md:table-cell text-sm text-muted-foreground">{p.method}</TableCell>
                  <TableCell className="text-center"><StatusBadge status={p.status} type={statusType[p.status]} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
