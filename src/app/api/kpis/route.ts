import { NextResponse } from "next/server";
import { getKpis } from "@/lib/queries/kpis";

export async function GET() {
  try {
    const data = await getKpis();
    return NextResponse.json({ data, source: "archestra-mcp-postgresql" });
  } catch {
    return NextResponse.json({ error: "Database query failed" }, { status: 500 });
  }
}
