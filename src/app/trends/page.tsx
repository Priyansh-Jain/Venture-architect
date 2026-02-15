import { TrendingUp, Youtube, Search, Globe, MapPin, Zap } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { getTrends } from "@/lib/queries/trends";

export const dynamic = "force-dynamic";

const sourceConfig: Record<
  string,
  { label: string; icon: React.ElementType; color: string }
> = {
  youtube: { label: "YouTube", icon: Youtube, color: "text-red-400" },
  brave_search: {
    label: "Brave Search",
    icon: Search,
    color: "text-pulse-orange",
  },
  social: { label: "Social", icon: Globe, color: "text-pulse-blue" },
  google_maps: {
    label: "Google Maps",
    icon: MapPin,
    color: "text-pulse-green",
  },
};

function formatVolume(volume: number): string {
  if (volume >= 1000000) return (volume / 1000000).toFixed(1) + "M";
  if (volume >= 1000) return (volume / 1000).toFixed(1) + "K";
  return volume.toString();
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  if (hours < 1) return "Just now";
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export default async function TrendsPage() {
  const trends = await getTrends();
  const hotTrends = trends.filter((t) => t.signalScore >= 0.85);
  const sourceCounts = trends.reduce(
    (acc, t) => {
      acc[t.source] = (acc[t.source] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Trend Intelligence
        </h1>
        <p className="text-muted-foreground mt-1">
          Real-time signals from YouTube, search, social, and maps — powering
          your inventory decisions
        </p>
      </div>

      {/* Source Breakdown */}
      <div className="grid gap-4 md:grid-cols-4">
        {Object.entries(sourceConfig).map(([key, config]) => {
          const Icon = config.icon;
          return (
            <Card key={key}>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                    <Icon className={`h-5 w-5 ${config.color}`} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">
                      {sourceCounts[key] || 0}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {config.label} signals
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Hot Trends */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-accent" />
            Hot Trends (Score 85+)
          </CardTitle>
          <CardDescription>
            High-confidence signals that should influence your next restocking
            decision
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {hotTrends.map((trend) => {
              const config = sourceConfig[trend.source];
              const Icon = config.icon;
              return (
                <div
                  key={trend.id}
                  className="rounded-xl border border-border bg-secondary/20 p-4 space-y-3 hover:border-primary/50 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <Icon className={`h-4 w-4 ${config.color}`} />
                      <span className="text-xs text-muted-foreground">
                        {config.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="h-2 w-2 rounded-full bg-pulse-green animate-pulse-dot" />
                      <span className="text-xs text-muted-foreground">
                        {timeAgo(trend.capturedAt)}
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="text-lg font-bold">{trend.keyword}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {trend.zoneName} &middot; {trend.categoryHint}
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                        Signal Score
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <Progress
                          value={trend.signalScore * 100}
                          className="h-2 w-20"
                        />
                        <span className="text-sm font-bold text-primary">
                          {(trend.signalScore * 100).toFixed(0)}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                        Volume
                      </p>
                      <p className="text-sm font-bold mt-1">
                        {formatVolume(trend.volume)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* All Signals */}
      <Card>
        <CardHeader>
          <CardTitle>All Signals</CardTitle>
          <CardDescription>
            Complete feed of trend signals, ordered by recency
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {[...trends]
            .sort(
              (a, b) =>
                new Date(b.capturedAt).getTime() -
                new Date(a.capturedAt).getTime()
            )
            .map((trend) => {
              const config = sourceConfig[trend.source];
              const Icon = config.icon;
              return (
                <div
                  key={trend.id}
                  className="flex items-center gap-4 rounded-lg border border-border p-3 hover:bg-secondary/30 transition-colors"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-secondary">
                    <Icon className={`h-4 w-4 ${config.color}`} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{trend.keyword}</p>
                    <p className="text-xs text-muted-foreground">
                      {trend.zoneName} &middot; {trend.categoryHint}
                    </p>
                  </div>
                  <Badge variant="outline" className="shrink-0 text-[10px]">
                    {formatVolume(trend.volume)} vol
                  </Badge>
                  <div className="w-16 text-right">
                    <span
                      className={`text-sm font-bold ${
                        trend.signalScore >= 0.85
                          ? "text-pulse-green"
                          : trend.signalScore >= 0.75
                            ? "text-pulse-orange"
                            : "text-muted-foreground"
                      }`}
                    >
                      {(trend.signalScore * 100).toFixed(0)}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground w-16 text-right shrink-0">
                    {timeAgo(trend.capturedAt)}
                  </span>
                </div>
              );
            })}
        </CardContent>
      </Card>
    </div>
  );
}
