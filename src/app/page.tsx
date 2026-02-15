import {
  Store,
  ShoppingCart,
  DollarSign,
  MapPin,
  AlertTriangle,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getKpis } from "@/lib/queries/kpis";
import { getStores } from "@/lib/queries/stores";
import { getTrends } from "@/lib/queries/trends";
import { getZones } from "@/lib/queries/zones";

export const dynamic = "force-dynamic";

function KpiCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
}: {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ElementType;
  trend?: { value: string; positive: boolean };
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <div className="flex items-center gap-1.5 mt-1">
          {trend && (
            <span
              className={`flex items-center text-xs font-medium ${
                trend.positive ? "text-pulse-green" : "text-destructive"
              }`}
            >
              {trend.positive ? (
                <ArrowUpRight className="h-3 w-3" />
              ) : (
                <ArrowDownRight className="h-3 w-3" />
              )}
              {trend.value}
            </span>
          )}
          <p className="text-xs text-muted-foreground">{subtitle}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}

const statusColors: Record<string, string> = {
  active: "bg-pulse-green/20 text-pulse-green border-pulse-green/30",
  setup: "bg-pulse-blue/20 text-pulse-blue border-pulse-blue/30",
  planning: "bg-pulse-orange/20 text-pulse-orange border-pulse-orange/30",
  paused: "bg-muted text-muted-foreground border-muted",
};

const sourceIcons: Record<string, string> = {
  youtube: "YT",
  brave_search: "BR",
  social: "SO",
  google_maps: "GM",
};

export default async function DashboardPage() {
  const [kpis, stores, trends, zones] = await Promise.all([
    getKpis(),
    getStores(),
    getTrends(),
    getZones(),
  ]);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Real-time overview of your dark store network
        </p>
      </div>

      {/* KPI Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="Active Stores"
          value={kpis.activeStores.toString()}
          subtitle="across 2 cities"
          icon={Store}
          trend={{ value: "+1 this week", positive: true }}
        />
        <KpiCard
          title="Orders Today"
          value={formatNumber(kpis.totalOrders)}
          subtitle="avg 12 min fulfillment"
          icon={ShoppingCart}
          trend={{ value: "+18%", positive: true }}
        />
        <KpiCard
          title="Revenue (30d)"
          value={formatCurrency(kpis.revenue30d)}
          subtitle="from active stores"
          icon={DollarSign}
          trend={{ value: "+24%", positive: true }}
        />
        <KpiCard
          title="Low Stock Alerts"
          value={kpis.lowStockAlerts.toString()}
          subtitle="items below reorder point"
          icon={AlertTriangle}
          trend={{ value: "2 critical", positive: false }}
        />
      </div>

      {/* Two-column layout */}
      <div className="grid gap-6 lg:grid-cols-7">
        {/* Zone Heatmap / Map Placeholder */}
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              Zone Coverage Map
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative h-[340px] rounded-lg border border-border bg-secondary/30 overflow-hidden">
              {/* Stylized map visualization */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="grid grid-cols-3 gap-3 p-6">
                  {zones.map((zone) => (
                    <div
                      key={zone.id}
                      className="group relative flex flex-col items-center gap-1.5 rounded-xl border border-border bg-card p-4 transition-all hover:border-primary hover:shadow-lg hover:shadow-primary/10"
                    >
                      <div
                        className="h-3 w-3 rounded-full animate-pulse-dot"
                        style={{
                          backgroundColor: `oklch(${0.4 + zone.fulfillmentGap * 0.4} ${0.15 + zone.fulfillmentGap * 0.1} ${zone.fulfillmentGap > 0.9 ? 25 : zone.fulfillmentGap > 0.85 ? 50 : 145})`,
                        }}
                      />
                      <span className="text-xs font-semibold text-center leading-tight">
                        {zone.name}
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        {zone.city}, {zone.state}
                      </span>
                      <div className="flex items-center gap-1 mt-0.5">
                        <div className="h-1.5 w-12 rounded-full bg-secondary overflow-hidden">
                          <div
                            className="h-full rounded-full bg-destructive"
                            style={{ width: `${zone.fulfillmentGap * 100}%` }}
                          />
                        </div>
                        <span className="text-[10px] font-mono text-muted-foreground">
                          {(zone.fulfillmentGap * 100).toFixed(0)}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {/* Legend */}
              <div className="absolute bottom-3 right-3 flex items-center gap-3 rounded-lg bg-card/80 backdrop-blur-sm border border-border px-3 py-2">
                <div className="flex items-center gap-1.5">
                  <div className="h-2 w-2 rounded-full bg-destructive" />
                  <span className="text-[10px] text-muted-foreground">
                    High Gap
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="h-2 w-2 rounded-full bg-pulse-orange" />
                  <span className="text-[10px] text-muted-foreground">
                    Medium
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="h-2 w-2 rounded-full bg-pulse-green" />
                  <span className="text-[10px] text-muted-foreground">
                    Covered
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Live Trend Feed */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-accent" />
              Live Trend Feed
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {trends.slice(0, 6).map((trend) => (
              <div
                key={trend.id}
                className="flex items-start gap-3 rounded-lg border border-border bg-secondary/30 p-3 transition-colors hover:bg-secondary/50"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-[10px] font-bold text-primary">
                  {sourceIcons[trend.source]}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium truncate">
                    {trend.keyword}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge
                      variant="outline"
                      className="text-[10px] px-1.5 py-0"
                    >
                      {trend.categoryHint}
                    </Badge>
                    <span className="text-[10px] text-muted-foreground">
                      {trend.zoneName}
                    </span>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-bold text-primary">
                    {(trend.signalScore * 100).toFixed(0)}
                  </div>
                  <div className="text-[10px] text-muted-foreground">
                    score
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Store Status Strip */}
      <Card>
        <CardHeader>
          <CardTitle>Store Fleet Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {stores.map((store) => (
              <div
                key={store.id}
                className="flex items-center gap-3 rounded-lg border border-border p-3"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Store className="h-5 w-5 text-primary" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold truncate">{store.name}</p>
                  <p className="text-xs text-muted-foreground truncate">
                    {store.zoneName}
                  </p>
                </div>
                <Badge variant="outline" className={statusColors[store.status]}>
                  {store.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
