import InventoryGrid from "@/components/InventoryGrid";
import { getInventory, type InventoryItem } from "@/lib/bricklink";

export const revalidate = 3600; // ISR: re-fetch from BrickLink at most once per hour

async function fetchInventory(): Promise<InventoryItem[]> {
  try {
    return await getInventory();
  } catch {
    return [];
  }
}

export default async function StorePage() {
  const items = await fetchInventory();
  const storeName = process.env.NEXT_PUBLIC_STORE_NAME ?? "My BrickLink Store";

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center gap-3">
          <span className="text-3xl select-none">🧱</span>
          <div>
            <h1 className="text-xl font-bold text-gray-900">{storeName}</h1>
            <p className="text-sm text-gray-500">Browse available LEGO inventory</p>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {items.length === 0 ? (
          <div className="text-center py-24 space-y-3">
            <p className="text-5xl">🔧</p>
            <p className="text-gray-500 font-medium">
              Could not load inventory. Add your BrickLink API credentials to{" "}
              <code className="bg-gray-100 px-1 rounded text-sm">.env.local</code>.
            </p>
          </div>
        ) : (
          <InventoryGrid items={items} />
        )}
      </main>
    </div>
  );
}
