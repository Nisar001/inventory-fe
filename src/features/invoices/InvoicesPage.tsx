import { FileText, Search, Filter, Download } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useState } from "react";

const invoices = [
  { id: "INV-2024-001", date: "2024-02-14", customer: "Rahul Sharma", amount: 12450, due: "2024-02-28", status: "Paid" },
  { id: "INV-2024-002", date: "2024-02-14", customer: "Priya Patel", amount: 8200, due: "2024-02-28", status: "Unpaid" },
  { id: "INV-2024-003", date: "2024-02-13", customer: "Amit Kumar", amount: 24800, due: "2024-02-27", status: "Paid" },
  { id: "INV-2024-004", date: "2024-02-10", customer: "Sneha Reddy", amount: 6100, due: "2024-02-14", status: "Overdue" },
  { id: "INV-2024-005", date: "2024-02-09", customer: "Vikram Singh", amount: 15750, due: "2024-02-23", status: "Paid" },
];

const statusType: Record<string, "success" | "warning" | "danger"> = { Paid: "success", Unpaid: "warning", Overdue: "danger" };

export default function InvoicesPage() {
  const [search, setSearch] = useState("");
  const filtered = invoices.filter((i) => i.customer.toLowerCase().includes(search.toLowerCase()) || i.id.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Invoices</h1>
          <p className="text-sm text-muted-foreground">View and manage invoices</p>
        </div>
        <Button variant="outline" size="sm"><Download className="mr-2 h-4 w-4" /> Export</Button>
      </div>
      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search invoices..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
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
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="hidden md:table-cell">Due Date</TableHead>
                <TableHead className="text-center">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((inv) => (
                <TableRow key={inv.id} className="cursor-pointer hover:bg-muted/50">
                  <TableCell className="font-mono text-sm font-medium">{inv.id}</TableCell>
                  <TableCell className="hidden sm:table-cell text-sm text-muted-foreground">{inv.date}</TableCell>
                  <TableCell className="text-sm font-medium">{inv.customer}</TableCell>
                  <TableCell className="text-right text-sm font-semibold">₹{inv.amount.toLocaleString()}</TableCell>
                  <TableCell className="hidden md:table-cell text-sm text-muted-foreground">{inv.due}</TableCell>
                  <TableCell className="text-center"><StatusBadge status={inv.status} type={statusType[inv.status]} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
