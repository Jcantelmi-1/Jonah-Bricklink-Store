"use client";

import Image from "next/image";
import { useState } from "react";
import type { InventoryItem } from "@/lib/bricklink";

interface Props {
  item: InventoryItem;
}

export default function ItemCard({ item }: Props) {
  const [imgError, setImgError] = useState(false);
  const price = parseFloat(item.unit_price);
  const displayPrice = isNaN(price) ? "—" : `$${price.toFixed(2)}`;
  const colorLabel = item.color_name === "(Not Applicable)" ? null : item.color_name;

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow flex flex-col overflow-hidden">
      <div className="relative bg-gray-50 h-44 flex items-center justify-center">
        {!imgError ? (
          <Image
            src={item.imageUrl}
            alt={item.item.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-contain p-3"
            onError={() => setImgError(true)}
            unoptimized
          />
        ) : (
          <div className="text-gray-300 text-5xl select-none">🧱</div>
        )}
      </div>

      <div className="flex flex-col flex-1 p-4 gap-1">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs text-gray-400 font-mono">{item.item.no}</p>
          <div className="flex gap-1 shrink-0">
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
              item.new_or_used === "N" ? "bg-blue-100 text-blue-800" : "bg-amber-100 text-amber-800"
            }`}>
              {item.new_or_used === "N" ? "New" : "Used"}
            </span>
            {item.is_stock_room && (
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">
                Stockroom
              </span>
            )}
          </div>
        </div>

        <h3 className="text-sm font-semibold text-gray-800 leading-snug line-clamp-2">
          {item.item.name}
        </h3>
        {colorLabel && <p className="text-xs text-gray-500">{colorLabel}</p>}

        <div className="mt-auto pt-3 flex items-center justify-between gap-2">
          <div>
            <p className="text-lg font-bold text-gray-900">{displayPrice}</p>
            <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
          </div>
          <a
            href={item.listingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 bg-[#FFD700] hover:bg-[#f0c800] text-gray-900 text-xs font-semibold px-3 py-2 rounded-lg transition-colors"
          >
            View on BrickLink
          </a>
        </div>
      </div>
    </div>
  );
}
