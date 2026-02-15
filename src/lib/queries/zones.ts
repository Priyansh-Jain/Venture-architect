import { query } from "@/lib/db";
import type { Zone } from "@/lib/types";

export async function getZones(): Promise<Zone[]> {
  return query<Zone>(`
    SELECT
      id,
      name,
      city,
      state,
      latitude::float AS "latitude",
      longitude::float AS "longitude",
      population,
      median_income AS "medianIncome",
      fulfillment_gap::float AS "fulfillmentGap",
      demand_score::float AS "demandScore",
      status
    FROM zones
    ORDER BY fulfillment_gap DESC
  `);
}
