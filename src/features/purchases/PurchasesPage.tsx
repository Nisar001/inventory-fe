import { Truck, Plus, Search, Filter, Download } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useState } from "react";

const purchases = [
  { id: "PO-001", date: "2024-02-14", supplier: "TextileCo Industries", items: 5, total: 45000, status: "Received" },
  { id: "PO-002", date: "2024-02-13", supplier: "SilkHouse Traders", items: 3, total: 28000, status: "Pending" },
  { id: "PO-003", date: "2024-02-12", supplier: "DenimWorks Ltd", items: 8, total: 62000, status: "In Transit" },
  { id: "PO-004", date: "2024-02-11", supplier: "LinenLife Exports", items: 4, total: 18500, status: "Received" },
  { id: "PO-005", date: "2024-02-10", supplier: "FabricArts Co", items: 6, total: 33000, status: "Ordered" },
];

const statusType: Record<string, "success" | "warning" | "info" | "neutral"> = {
  Received: "success", Pending: "warning", "In Transit": "info", Ordered: "neutral",
};

export default function PurchasesPage() {
  const [search, setSearch] = useState("");
  const filtered = purchases.filter((p) => p.supplier.toLowerCase().includes(search.toLowerCase()) || p.id.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Purchases</h1>
          <p className="text-sm text-muted-foreground">Manage purchase orders and suppliers</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><Download className="mr-2 h-4 w-4" /> Export</Button>
          <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90"><Plus className="mr-2 h-4 w-4" /> New Purchase</Button>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search purchases..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <Button variant="outline" size="icon"><Filter className="h-4 w-4" /></Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>PO Number</TableHead>
                <TableHead className="hidden sm:table-cell">Date</TableHead>
                <TableHead>Supplier</TableHead>
                <TableHead className="text-right hidden md:table-cell">Items</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead className="text-center">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((po) => (
                <TableRow key={po.id} className="cursor-pointer hover:bg-muted/50">
                  <TableCell className="font-mono text-sm font-medium">{po.id}</TableCell>
                  <TableCell className="hidden sm:table-cell text-sm text-muted-foreground">{po.date}</TableCell>
                  <TableCell className="text-sm font-medium">{po.supplier}</TableCell>
                  <TableCell className="text-right hidden md:table-cell text-sm">{po.items}</TableCell>
                  <TableCell className="text-right text-sm font-semibold">₹{po.total.toLocaleString()}</TableCell>
                  <TableCell className="text-center"><StatusBadge status={po.status} type={statusType[po.status]} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
