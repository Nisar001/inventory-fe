import { useState } from "react";
import { Users, Plus, Search, Filter, Download, Phone, Mail } from "lucide-react";
import { StatCard } from "@/components/common/StatCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

const customers = [
  { id: 1, name: "Rahul Sharma", phone: "+91 98765 43210", email: "rahul@example.com", purchases: 48, balance: 0, tier: "Gold" },
  { id: 2, name: "Priya Patel", phone: "+91 87654 32109", email: "priya@example.com", purchases: 32, balance: 8200, tier: "Silver" },
  { id: 3, name: "Amit Kumar", phone: "+91 76543 21098", email: "amit@example.com", purchases: 124, balance: 0, tier: "Platinum" },
  { id: 4, name: "Sneha Reddy", phone: "+91 65432 10987", email: "sneha@example.com", purchases: 15, balance: 6100, tier: "Bronze" },
  { id: 5, name: "Vikram Singh", phone: "+91 54321 09876", email: "vikram@example.com", purchases: 67, balance: 0, tier: "Gold" },
  { id: 6, name: "Meera Joshi", phone: "+91 43210 98765", email: "meera@example.com", purchases: 23, balance: 3400, tier: "Silver" },
];

const tierType: Record<string, "success" | "warning" | "info" | "neutral"> = {
  Platinum: "info",
  Gold: "success",
  Silver: "neutral",
  Bronze: "warning",
};

export default function CustomersPage() {
  const [search, setSearch] = useState("");
  const filtered = customers.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search)
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Customers</h1>
          <p className="text-sm text-muted-foreground">{customers.length} registered customers</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><Download className="mr-2 h-4 w-4" /> Export</Button>
          <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Plus className="mr-2 h-4 w-4" /> Add Customer
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard title="Total Customers" value="248" change="+12 this month" changeType="positive" icon={Users} />
        <StatCard title="Active Customers" value="186" change="75% of total" changeType="neutral" icon={Users} />
        <StatCard title="Outstanding Balance" value="₹17,700" change="4 customers" changeType="negative" icon={Users} iconColor="bg-warning/10" />
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search by name or phone..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <Button variant="outline" size="icon"><Filter className="h-4 w-4" /></Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead className="hidden sm:table-cell">Contact</TableHead>
                <TableHead className="text-right">Purchases</TableHead>
                <TableHead className="text-right hidden sm:table-cell">Balance</TableHead>
                <TableHead className="text-center">Tier</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((c) => (
                <TableRow key={c.id} className="cursor-pointer hover:bg-muted/50">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-accent/10 text-accent text-xs font-semibold">
                          {c.name.split(" ").map(n => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-sm">{c.name}</p>
                        <p className="text-xs text-muted-foreground sm:hidden">{c.phone}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <div className="flex flex-col gap-0.5">
                      <span className="flex items-center gap-1 text-xs text-muted-foreground"><Phone className="h-3 w-3" />{c.phone}</span>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground"><Mail className="h-3 w-3" />{c.email}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right text-sm font-medium">{c.purchases}</TableCell>
                  <TableCell className="text-right text-sm hidden sm:table-cell">
                    {c.balance > 0 ? <span className="text-destructive font-medium">₹{c.balance.toLocaleString()}</span> : <span className="text-success">—</span>}
                  </TableCell>
                  <TableCell className="text-center">
                    <StatusBadge status={c.tier} type={tierType[c.tier]} />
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
