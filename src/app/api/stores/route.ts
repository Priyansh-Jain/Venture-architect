import { NextResponse } from "next/server";
import { getStores } from "@/lib/queries/stores";

export async function GET() {
  try {
    const data = await getStores();
    return NextResponse.json({ data, source: "archestra-mcp-postgresql" });
  } catch {
    return NextResponse.json({ error: "Database query failed" }, { status: 500 });
  }
}
