import { query } from "@/lib/db";
import type { Kpis } from "@/lib/types";

export async function getKpis(): Promise<Kpis> {
  const rows = await query<Kpis>(`
    SELECT
      (SELECT COUNT(*)::int FROM stores WHERE status = 'active') AS "activeStores",
      (SELECT COUNT(*)::int FROM orders WHERE created_at >= CURRENT_DATE) AS "totalOrders",
      (SELECT COALESCE(SUM(total_amount), 0)::float FROM orders WHERE created_at >= NOW() - INTERVAL '30 days') AS "revenue30d",
      (SELECT COUNT(*)::int FROM zones) AS "zonesIdentified",
      (SELECT ROUND(AVG(fulfillment_gap), 2)::float FROM zones) AS "avgFulfillmentGap",
      (SELECT COUNT(*)::int FROM store_inventory WHERE quantity <= reorder_point) AS "lowStockAlerts",
      (SELECT COUNT(*)::int FROM trend_signals WHERE signal_score >= 0.85) AS "trendingItems"
  `);
  return rows[0];
}
