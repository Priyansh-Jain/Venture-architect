import { query } from "@/lib/db";
import type { Store } from "@/lib/types";

export async function getStores(): Promise<Store[]> {
  return query<Store>(`
    SELECT
      s.id,
      s.zone_id AS "zoneId",
      z.name AS "zoneName",
      s.name,
      s.address,
      s.size_sqft AS "sizeSqft",
      s.monthly_rent::float AS "monthlyRent",
      s.max_skus AS "maxSkus",
      s.status,
      COALESCE(today.cnt, 0)::int AS "ordersToday",
      COALESCE(month.rev, 0)::float AS "revenue30d"
    FROM stores s
    JOIN zones z ON s.zone_id = z.id
    LEFT JOIN (
      SELECT store_id, COUNT(*)::int AS cnt
      FROM orders
      WHERE created_at >= CURRENT_DATE
      GROUP BY store_id
    ) today ON today.store_id = s.id
    LEFT JOIN (
      SELECT store_id, SUM(total_amount)::float AS rev
      FROM orders
      WHERE created_at >= NOW() - INTERVAL '30 days'
      GROUP BY store_id
    ) month ON month.store_id = s.id
    ORDER BY s.name
  `);
}
