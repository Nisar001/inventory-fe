import { useState } from "react";
import { Warehouse, Package, ArrowUpDown, Search, Filter } from "lucide-react";
import { StatCard } from "@/components/common/StatCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";

const inventoryItems = [
  { product: "Cotton Fabric (White)", sku: "CF-WHT-001", warehouse: "Main Warehouse", available: 245, reserved: 20, reorder: 50, value: 110250 },
  { product: "Silk Saree (Red)", sku: "SS-RED-002", warehouse: "Main Warehouse", available: 12, reserved: 3, reorder: 30, value: 38400 },
  { product: "Denim Jeans (32)", sku: "DJ-32-003", warehouse: "Retail Store", available: 8, reserved: 2, reorder: 25, value: 14400 },
  { product: "Linen Shirt (M)", sku: "LS-M-004", warehouse: "Main Warehouse", available: 0, reserved: 0, reorder: 40, value: 0 },
  { product: "Chiffon Dupatta", sku: "CD-MIX-005", warehouse: "Retail Store", available: 180, reserved: 15, reorder: 30, value: 117000 },
  { product: "Polyester Blend", sku: "PB-NVY-006", warehouse: "Main Warehouse", available: 320, reserved: 0, reorder: 60, value: 121600 },
];

export default function InventoryPage() {
  const [search, setSearch] = useState("");

  const filtered = inventoryItems.filter(
    (i) => i.product.toLowerCase().includes(search.toLowerCase()) || i.sku.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Inventory</h1>
        <p className="text-sm text-muted-foreground">Track stock levels across all warehouses</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Items" value="765" icon={Package} change="Across 2 warehouses" />
        <StatCard title="Total Value" value="₹4,01,650" icon={Warehouse} change="+₹22,400 this week" changeType="positive" />
        <StatCard title="Low Stock" value="14" icon={ArrowUpDown} change="Below reorder level" changeType="negative" />
        <StatCard title="Out of Stock" value="3" icon={Package} change="Needs immediate restock" changeType="negative" iconColor="bg-destructive/10" />
      </div>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All Warehouses</TabsTrigger>
          <TabsTrigger value="main">Main Warehouse</TabsTrigger>
          <TabsTrigger value="retail">Retail Store</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input placeholder="Search inventory..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
                </div>
                <Button variant="outline" size="icon"><Filter className="h-4 w-4" /></Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead className="hidden md:table-cell">Warehouse</TableHead>
                    <TableHead className="text-right">Available</TableHead>
                    <TableHead className="text-right hidden sm:table-cell">Reserved</TableHead>
                    <TableHead className="hidden lg:table-cell">Stock Level</TableHead>
                    <TableHead className="text-right hidden sm:table-cell">Value</TableHead>
                    <TableHead className="text-center">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((item) => {
                    const level = item.reorder > 0 ? (item.available / item.reorder) * 100 : 0;
                    const status = item.available === 0 ? "Out of Stock" : level < 50 ? "Low" : "OK";
                    const statusT = item.available === 0 ? "danger" as const : level < 50 ? "warning" as const : "success" as const;
                    return (
                      <TableRow key={item.sku}>
                        <TableCell>
                          <p className="font-medium text-sm">{item.product}</p>
                          <p className="text-xs text-muted-foreground font-mono">{item.sku}</p>
                        </TableCell>
                        <TableCell className="hidden md:table-cell text-sm">{item.warehouse}</TableCell>
                        <TableCell className="text-right text-sm font-medium">{item.available}</TableCell>
                        <TableCell className="text-right text-sm hidden sm:table-cell">{item.reserved}</TableCell>
                        <TableCell className="hidden lg:table-cell">
                          <Progress value={Math.min(level, 100)} className="h-2 w-24" />
                        </TableCell>
                        <TableCell className="text-right text-sm hidden sm:table-cell">₹{item.value.toLocaleString()}</TableCell>
                        <TableCell className="text-center">
                          <StatusBadge status={status} type={statusT} />
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="main"><Card><CardContent className="p-6 text-sm text-muted-foreground">Filtered view for Main Warehouse</CardContent></Card></TabsContent>
        <TabsContent value="retail"><Card><CardContent className="p-6 text-sm text-muted-foreground">Filtered view for Retail Store</CardContent></Card></TabsContent>
      </Tabs>
    </div>
  );
}
