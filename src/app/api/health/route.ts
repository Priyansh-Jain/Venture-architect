import { NextResponse } from "next/server";
import { query } from "@/lib/db";

export async function GET() {
  try {
    const tables = await query<{ table_name: string; row_count: number }>(`
      SELECT
        t.table_name,
        (SELECT COUNT(*)::int FROM information_schema.columns c WHERE c.table_name = t.table_name) AS row_count
      FROM information_schema.tables t
      WHERE t.table_schema = 'public' AND t.table_type = 'BASE TABLE'
      ORDER BY t.table_name
    `);

    const counts = await query<{ name: string; count: number }>(`
      SELECT 'zones' AS name, COUNT(*)::int AS count FROM zones
      UNION ALL SELECT 'stores', COUNT(*)::int FROM stores
      UNION ALL SELECT 'products', COUNT(*)::int FROM products
      UNION ALL SELECT 'store_inventory', COUNT(*)::int FROM store_inventory
      UNION ALL SELECT 'trend_signals', COUNT(*)::int FROM trend_signals
      UNION ALL SELECT 'orders', COUNT(*)::int FROM orders
      UNION ALL SELECT 'categories', COUNT(*)::int FROM categories
    `);

    return NextResponse.json({
      status: "connected",
      database: "darkpulse",
      engine: "PostgreSQL (managed via Archestra MCP)",
      tables: tables.length,
      records: Object.fromEntries(counts.map((c) => [c.name, c.count])),
      source: "archestra-mcp-postgresql",
    });
  } catch {
    return NextResponse.json({ status: "disconnected", error: "Database unreachable" }, { status: 500 });
  }
}
