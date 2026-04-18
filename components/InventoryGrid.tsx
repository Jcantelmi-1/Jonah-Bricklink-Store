"use client";

import { useMemo, useState } from "react";
import type { InventoryItem } from "@/lib/bricklink";
import ItemCard from "./ItemCard";
import SearchBar from "./SearchBar";
import FilterPanel, { type Filters } from "./FilterPanel";

interface Props {
  items: InventoryItem[];
}

export default function InventoryGrid({ items }: Props) {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<Filters>({ type: "", color: "" });

  const availableTypes = useMemo(
    () => [...new Set(items.map((i) => i.item.type))].sort(),
    [items]
  );

  const availableColors = useMemo(
    () => [...new Set(items.map((i) => i.color_name))].sort(),
    [items]
  );

  const filtered = useMemo(() => {
    const query = search.toLowerCase();
    return items.filter((item) => {
      if (
        query &&
        !item.item.name.toLowerCase().includes(query) &&
        !item.item.no.toLowerCase().includes(query) &&
        !item.color_name.toLowerCase().includes(query)
      ) {
        return false;
      }
      if (filters.type && item.item.type !== filters.type) return false;
      if (filters.color && item.color_name !== filters.color) return false;
      return true;
    });
  }, [items, search, filters]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <SearchBar value={search} onChange={setSearch} />
        </div>
        <FilterPanel
          filters={filters}
          onChange={setFilters}
          availableTypes={availableTypes}
          availableColors={availableColors}
        />
      </div>

      <p className="text-sm text-gray-500">
        {filtered.length} item{filtered.length !== 1 ? "s" : ""}
        {items.length !== filtered.length ? ` of ${items.length}` : ""}
      </p>

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-400">No items match your search.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((item) => (
            <ItemCard key={item.inventory_id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
