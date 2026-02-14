import { BarChart3, FileText, TrendingUp, DollarSign, Package, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const reports = [
  { title: "Stock Report", description: "Current stock levels, valuation, and movement analysis", icon: Package, color: "bg-accent/10 text-accent" },
  { title: "Sales Report", description: "Sales summary by product, customer, and time period", icon: TrendingUp, color: "bg-success/10 text-success" },
  { title: "Purchase Report", description: "Purchase orders, GRN tracking, and supplier analysis", icon: FileText, color: "bg-info/10 text-info" },
  { title: "Profit & Loss", description: "Revenue, costs, and net profit breakdown", icon: DollarSign, color: "bg-warning/10 text-warning" },
  { title: "Customer Report", description: "Customer purchase history and outstanding balances", icon: Users, color: "bg-accent/10 text-accent" },
  { title: "Tax Report", description: "GST summary, HSN-wise tax breakdown", icon: BarChart3, color: "bg-destructive/10 text-destructive" },
];

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Reports</h1>
        <p className="text-sm text-muted-foreground">Generate and export business reports</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reports.map((r) => (
          <Card key={r.title} className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="flex items-start gap-4 p-5">
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${r.color}`}>
                <r.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">{r.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">{r.description}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
