import { NextResponse } from "next/server";
import { getTrends } from "@/lib/queries/trends";

export async function GET() {
  try {
    const data = await getTrends();
    return NextResponse.json({ data, source: "archestra-mcp-postgresql" });
  } catch {
    return NextResponse.json({ error: "Database query failed" }, { status: 500 });
  }
}
