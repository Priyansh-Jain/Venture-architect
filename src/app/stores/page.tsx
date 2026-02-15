import { Store, MapPin, DollarSign, Package, ShoppingCart } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getStores } from "@/lib/queries/stores";

export const dynamic = "force-dynamic";

const statusColors: Record<string, string> = {
  active: "bg-pulse-green/20 text-pulse-green border-pulse-green/30",
  setup: "bg-pulse-blue/20 text-pulse-blue border-pulse-blue/30",
  planning: "bg-pulse-orange/20 text-pulse-orange border-pulse-orange/30",
  paused: "bg-muted text-muted-foreground border-muted",
  closed: "bg-destructive/20 text-destructive border-destructive/30",
};

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(value);
}

export default async function StoresPage() {
  const stores = await getStores();
  const activeStores = stores.filter((s) => s.status === "active");
  const totalRevenue = stores.reduce((sum, s) => sum + s.revenue30d, 0);
  const totalOrders = stores.reduce((sum, s) => sum + s.ordersToday, 0);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Stores</h1>
        <p className="text-muted-foreground mt-1">
          Manage your micro-fulfillment center network
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Store className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stores.length}</p>
                <p className="text-xs text-muted-foreground">Total Stores</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-pulse-green/10">
                <MapPin className="h-5 w-5 text-pulse-green" />
              </div>
              <div>
                <p className="text-2xl font-bold">{activeStores.length}</p>
                <p className="text-xs text-muted-foreground">Active</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                <DollarSign className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {formatCurrency(totalRevenue)}
                </p>
                <p className="text-xs text-muted-foreground">Revenue (30d)</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <ShoppingCart className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{totalOrders}</p>
                <p className="text-xs text-muted-foreground">Orders Today</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Stores Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Stores</CardTitle>
          <CardDescription>
            Click a store to manage inventory and operations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Store</TableHead>
                <TableHead>Zone</TableHead>
                <TableHead>Address</TableHead>
                <TableHead className="text-right">Size</TableHead>
                <TableHead className="text-right">Rent/mo</TableHead>
                <TableHead className="text-right">SKUs</TableHead>
                <TableHead className="text-right">Orders Today</TableHead>
                <TableHead className="text-right">Revenue (30d)</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {stores.map((store) => (
                <TableRow key={store.id} className="cursor-pointer">
                  <TableCell className="font-semibold">{store.name}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="h-3 w-3 text-muted-foreground" />
                      {store.zoneName}
                    </div>
                  </TableCell>
                  <TableCell className="max-w-[200px] truncate text-muted-foreground">
                    {store.address}
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {store.sizeSqft.toLocaleString()} ft²
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {formatCurrency(store.monthlyRent)}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <Package className="h-3 w-3 text-muted-foreground" />
                      {store.maxSkus}
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-mono font-semibold">
                    {store.ordersToday}
                  </TableCell>
                  <TableCell className="text-right font-mono font-semibold">
                    {formatCurrency(store.revenue30d)}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={statusColors[store.status]}
                    >
                      {store.status}
                    </Badge>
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
