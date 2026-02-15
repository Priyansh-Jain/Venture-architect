import { NextResponse } from "next/server";
import { getInventory } from "@/lib/queries/inventory";

export async function GET() {
  try {
    const data = await getInventory();
    return NextResponse.json({ data, source: "archestra-mcp-postgresql" });
  } catch {
    return NextResponse.json({ error: "Database query failed" }, { status: 500 });
  }
}
