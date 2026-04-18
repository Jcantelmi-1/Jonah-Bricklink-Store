import { NextResponse } from "next/server";
import { getInventory, type InventoryItem } from "@/lib/bricklink";

interface Cache {
  data: InventoryItem[];
  fetchedAt: number;
}

// Module-level cache — persists across requests in the same Node.js process
let cache: Cache | null = null;
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

export async function GET() {
  const now = Date.now();

  if (cache && now - cache.fetchedAt < CACHE_TTL_MS) {
    return NextResponse.json(cache.data);
  }

  try {
    const data = await getInventory();
    cache = { data, fetchedAt: now };
    return NextResponse.json(data);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to fetch inventory";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
