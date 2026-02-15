import { query } from "@/lib/db";
import type { TrendSignal } from "@/lib/types";

export async function getTrends(): Promise<TrendSignal[]> {
  return query<TrendSignal>(`
    SELECT
      ts.id,
      z.name AS "zoneName",
      ts.source,
      ts.keyword,
      ts.signal_score::float AS "signalScore",
      ts.volume,
      ts.category_hint AS "categoryHint",
      ts.captured_at AS "capturedAt"
    FROM trend_signals ts
    LEFT JOIN zones z ON ts.zone_id = z.id
    ORDER BY ts.captured_at DESC
  `);
}
