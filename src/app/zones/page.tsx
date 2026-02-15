import {
  MapPin,
  Users,
  DollarSign,
  AlertTriangle,
  TrendingUp,
  CheckCircle2,
  Clock,
  Eye,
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
import { getZones } from "@/lib/queries/zones";
import { getStores } from "@/lib/queries/stores";
import { getTrends } from "@/lib/queries/trends";

export const dynamic = "force-dynamic";

const statusConfig: Record<
  string,
  { label: string; icon: React.ElementType; color: string; bg: string }
> = {
  identified: {
    label: "Identified",
    icon: Eye,
    color: "text-muted-foreground",
    bg: "bg-muted/50 border-muted",
  },
  surveyed: {
    label: "Surveyed",
    icon: Clock,
    color: "text-pulse-orange",
    bg: "bg-pulse-orange/20 border-pulse-orange/30",
  },
  approved: {
    label: "Approved",
    icon: CheckCircle2,
    color: "text-pulse-blue",
    bg: "bg-pulse-blue/20 border-pulse-blue/30",
  },
  active: {
    label: "Active",
    icon: TrendingUp,
    color: "text-pulse-green",
    bg: "bg-pulse-green/20 border-pulse-green/30",
  },
};

function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(value);
}

export default async function ZonesPage() {
  const [zones, stores, trends] = await Promise.all([
    getZones(),
    getStores(),
    getTrends(),
  ]);
  const avgGap =
    zones.reduce((sum, z) => sum + z.fulfillmentGap, 0) / zones.length;
  const activeZones = zones.filter((z) => z.status === "active");
  const totalPop = zones.reduce((sum, z) => sum + z.population, 0);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Zones</h1>
        <p className="text-muted-foreground mt-1">
          Underserved city blocks identified by density mapping and fulfillment
          gap analysis
        </p>
      </div>

      {/* Summary */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{zones.length}</p>
                <p className="text-xs text-muted-foreground">Zones Tracked</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-pulse-green/10">
                <TrendingUp className="h-5 w-5 text-pulse-green" />
              </div>
              <div>
                <p className="text-2xl font-bold">{activeZones.length}</p>
                <p className="text-xs text-muted-foreground">Active Zones</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{formatNumber(totalPop)}</p>
                <p className="text-xs text-muted-foreground">
                  Total Population
                </p>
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
                <p className="text-2xl font-bold">
                  {(avgGap * 100).toFixed(0)}%
                </p>
                <p className="text-xs text-muted-foreground">
                  Avg Fulfillment Gap
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Zone Cards */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {[...zones]
          .sort((a, b) => b.fulfillmentGap - a.fulfillmentGap)
          .map((zone) => {
            const config = statusConfig[zone.status];
            const StatusIcon = config.icon;
            const zoneStores = stores.filter((s) => s.zoneId === zone.id);
            const zoneTrends = trends.filter(
              (t) => t.zoneName === zone.name
            );
            const topTrend = [...zoneTrends].sort(
              (a, b) => b.signalScore - a.signalScore
            )[0];

            return (
              <Card
                key={zone.id}
                className="hover:border-primary/50 transition-colors"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{zone.name}</CardTitle>
                      <CardDescription>
                        {zone.city}, {zone.state}
                      </CardDescription>
                    </div>
                    <Badge variant="outline" className={config.bg}>
                      <StatusIcon
                        className={`h-3 w-3 mr-1 ${config.color}`}
                      />
                      {config.label}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Fulfillment Gap */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs text-muted-foreground">
                        Fulfillment Gap
                      </span>
                      <span className="text-sm font-bold text-destructive">
                        {(zone.fulfillmentGap * 100).toFixed(0)}%
                      </span>
                    </div>
                    <Progress
                      value={zone.fulfillmentGap * 100}
                      className="h-2"
                    />
                  </div>

                  {/* Demand Score */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs text-muted-foreground">
                        Demand Score
                      </span>
                      <span className="text-sm font-bold text-primary">
                        {(zone.demandScore * 100).toFixed(0)}%
                      </span>
                    </div>
                    <Progress
                      value={zone.demandScore * 100}
                      className="h-2"
                    />
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="rounded-lg bg-secondary/30 p-2.5">
                      <div className="flex items-center gap-1.5">
                        <Users className="h-3 w-3 text-muted-foreground" />
                        <span className="text-[10px] text-muted-foreground">
                          Population
                        </span>
                      </div>
                      <p className="text-sm font-bold mt-0.5">
                        {formatNumber(zone.population)}
                      </p>
                    </div>
                    <div className="rounded-lg bg-secondary/30 p-2.5">
                      <div className="flex items-center gap-1.5">
                        <DollarSign className="h-3 w-3 text-muted-foreground" />
                        <span className="text-[10px] text-muted-foreground">
                          Median Income
                        </span>
                      </div>
                      <p className="text-sm font-bold mt-0.5">
                        {formatCurrency(zone.medianIncome)}
                      </p>
                    </div>
                  </div>

                  {/* Zone Intelligence */}
                  <div className="border-t border-border pt-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        Stores in zone
                      </span>
                      <span className="text-sm font-semibold">
                        {zoneStores.length}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        Active signals
                      </span>
                      <span className="text-sm font-semibold">
                        {zoneTrends.length}
                      </span>
                    </div>
                    {topTrend && (
                      <div className="rounded-lg bg-primary/5 border border-primary/10 p-2">
                        <p className="text-[10px] uppercase tracking-wider text-primary mb-1">
                          Top Trend
                        </p>
                        <p className="text-xs font-medium">
                          {topTrend.keyword}
                        </p>
                        <p className="text-[10px] text-muted-foreground mt-0.5">
                          Score:{" "}
                          {(topTrend.signalScore * 100).toFixed(0)}{" "}
                          &middot; {topTrend.categoryHint}
                        </p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
      </div>
    </div>
  );
}
