import { useState } from "react";
import { Package, Plus, Search, Filter, Download } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/common/StatusBadge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const products = [
  { id: "PRD-001", name: "Cotton Fabric (White)", sku: "CF-WHT-001", category: "Fabrics", brand: "TextileCo", stock: 245, price: 450, status: "In Stock" },
  { id: "PRD-002", name: "Silk Saree (Red)", sku: "SS-RED-002", category: "Sarees", brand: "SilkHouse", stock: 12, price: 3200, status: "Low Stock" },
  { id: "PRD-003", name: "Denim Jeans (32)", sku: "DJ-32-003", category: "Pants", brand: "DenimWorks", stock: 8, price: 1800, status: "Low Stock" },
  { id: "PRD-004", name: "Linen Shirt (M)", sku: "LS-M-004", category: "Shirts", brand: "LinenLife", stock: 0, price: 1200, status: "Out of Stock" },
  { id: "PRD-005", name: "Chiffon Dupatta", sku: "CD-MIX-005", category: "Accessories", brand: "FabricArts", stock: 180, price: 650, status: "In Stock" },
  { id: "PRD-006", name: "Polyester Blend (Navy)", sku: "PB-NVY-006", category: "Fabrics", brand: "TextileCo", stock: 320, price: 380, status: "In Stock" },
  { id: "PRD-007", name: "Embroidered Kurta (L)", sku: "EK-L-007", category: "Shirts", brand: "EthnicWear", stock: 45, price: 2100, status: "In Stock" },
  { id: "PRD-008", name: "Rayon Palazzo (Free)", sku: "RP-FR-008", category: "Pants", brand: "ComfortFit", stock: 5, price: 900, status: "Low Stock" },
];

type StatusType = "success" | "warning" | "danger";
const statusType: Record<string, StatusType> = {
  "In Stock": "success",
  "Low Stock": "warning",
  "Out of Stock": "danger",
};

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const filtered = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "all" || p.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Products</h1>
          <p className="text-sm text-muted-foreground">{products.length} products in catalog</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" /> Export
          </Button>
          <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Plus className="mr-2 h-4 w-4" /> Add Product
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by name or SKU..."
                className="pl-9"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Fabrics">Fabrics</SelectItem>
                  <SelectItem value="Shirts">Shirts</SelectItem>
                  <SelectItem value="Pants">Pants</SelectItem>
                  <SelectItem value="Sarees">Sarees</SelectItem>
                  <SelectItem value="Accessories">Accessories</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead className="hidden sm:table-cell">SKU</TableHead>
                <TableHead className="hidden md:table-cell">Category</TableHead>
                <TableHead className="text-right">Stock</TableHead>
                <TableHead className="text-right hidden sm:table-cell">Price</TableHead>
                <TableHead className="text-center">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((product) => (
                <TableRow key={product.id} className="cursor-pointer hover:bg-muted/50">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-md bg-secondary">
                        <Package className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{product.name}</p>
                        <p className="text-xs text-muted-foreground">{product.brand}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell text-sm text-muted-foreground font-mono">{product.sku}</TableCell>
                  <TableCell className="hidden md:table-cell text-sm">{product.category}</TableCell>
                  <TableCell className="text-right text-sm font-medium">{product.stock}</TableCell>
                  <TableCell className="text-right text-sm hidden sm:table-cell">₹{product.price.toLocaleString()}</TableCell>
                  <TableCell className="text-center">
                    <StatusBadge status={product.status} type={statusType[product.status]} />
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
