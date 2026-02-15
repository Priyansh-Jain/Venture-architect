import {
  Package,
  AlertTriangle,
  CheckCircle2,
  ArrowDown,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getInventory } from "@/lib/queries/inventory";
import { getProducts } from "@/lib/queries/products";

export const dynamic = "force-dynamic";

function getStockStatus(quantity: number, reorderPoint: number) {
  if (quantity <= reorderPoint * 0.5)
    return {
      label: "Critical",
      bg: "bg-destructive/20 border-destructive/30 text-destructive",
    };
  if (quantity <= reorderPoint)
    return {
      label: "Low",
      bg: "bg-pulse-orange/20 border-pulse-orange/30 text-pulse-orange",
    };
  return {
    label: "OK",
    bg: "bg-pulse-green/20 border-pulse-green/30 text-pulse-green",
  };
}

function formatCurrency(value: number) {
  return "$" + value.toFixed(2);
}

export default async function InventoryPage() {
  const [inventory, products] = await Promise.all([
    getInventory(),
    getProducts(),
  ]);
  const totalItems = inventory.reduce((sum, i) => sum + i.quantity, 0);
  const lowStock = inventory.filter((i) => i.quantity <= i.reorderPoint);
  const criticalStock = inventory.filter(
    (i) => i.quantity <= i.reorderPoint * 0.5
  );
  const uniqueProducts = new Set(inventory.map((i) => i.product.id)).size;

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Inventory</h1>
        <p className="text-muted-foreground mt-1">
          Track stock levels across all stores with smart reorder alerts
        </p>
      </div>

      {/* Summary */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Package className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{totalItems}</p>
                <p className="text-xs text-muted-foreground">Total Units</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <CheckCircle2 className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{uniqueProducts}</p>
                <p className="text-xs text-muted-foreground">Unique SKUs</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-pulse-orange/10">
                <ArrowDown className="h-5 w-5 text-pulse-orange" />
              </div>
              <div>
                <p className="text-2xl font-bold">{lowStock.length}</p>
                <p className="text-xs text-muted-foreground">Low Stock</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
                <AlertTriangle className="h-5 w-5 text-destructive" />
              </div>
              <div>
                <p className="text-2xl font-bold">{criticalStock.length}</p>
                <p className="text-xs text-muted-foreground">Critical</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Inventory Table */}
      <Card>
        <CardHeader>
          <CardTitle>Stock Levels</CardTitle>
          <CardDescription>
            All inventory items across active stores, sorted by urgency
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Store</TableHead>
                <TableHead>Stock Level</TableHead>
                <TableHead className="text-right">Qty</TableHead>
                <TableHead className="text-right">Reorder At</TableHead>
                <TableHead className="text-right">Cost</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Restocked</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[...inventory]
                .sort((a, b) => {
                  const ratioA = a.quantity / a.reorderPoint;
                  const ratioB = b.quantity / b.reorderPoint;
                  return ratioA - ratioB;
                })
                .map((item) => {
                  const status = getStockStatus(
                    item.quantity,
                    item.reorderPoint
                  );
                  const fillPercent = Math.min(
                    (item.quantity / item.maxQuantity) * 100,
                    100
                  );
                  return (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">
                        {item.product.name}
                      </TableCell>
                      <TableCell className="font-mono text-xs text-muted-foreground">
                        {item.product.sku}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-[10px]">
                          {item.product.category}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm">
                        {item.storeName}
                      </TableCell>
                      <TableCell className="w-[120px]">
                        <Progress value={fillPercent} className="h-2" />
                      </TableCell>
                      <TableCell className="text-right font-mono font-semibold">
                        {item.quantity}
                      </TableCell>
                      <TableCell className="text-right font-mono text-sm text-muted-foreground">
                        {item.reorderPoint}
                      </TableCell>
                      <TableCell className="text-right font-mono text-sm">
                        {formatCurrency(item.product.unitCost)}
                      </TableCell>
                      <TableCell className="text-right font-mono text-sm">
                        {formatCurrency(item.product.unitPrice)}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={status.bg}>
                          {status.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {item.lastRestocked}
                      </TableCell>
                    </TableRow>
                  );
                })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Product Catalog */}
      <Card>
        <CardHeader>
          <CardTitle>Product Catalog</CardTitle>
          <CardDescription>
            Master list of all products available for stocking
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-3 rounded-lg border border-border p-3 hover:bg-secondary/30 transition-colors"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Package className="h-4 w-4 text-primary" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium truncate">
                    {product.name}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-muted-foreground">
                      {product.sku}
                    </span>
                    <span className="text-xs font-semibold text-primary">
                      {formatCurrency(product.unitPrice)}
                    </span>
                  </div>
                </div>
                <Badge variant="outline" className="text-[10px] shrink-0">
                  {product.category}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
