import { NextResponse } from "next/server";
import { getZones } from "@/lib/queries/zones";

export async function GET() {
  try {
    const data = await getZones();
    return NextResponse.json({ data, source: "archestra-mcp-postgresql" });
  } catch {
    return NextResponse.json({ error: "Database query failed" }, { status: 500 });
  }
}
