"use client";

export interface Filters {
  type: string;
  color: string;
}

interface Props {
  filters: Filters;
  onChange: (filters: Filters) => void;
  availableTypes: string[];
  availableColors: string[];
}

export default function FilterPanel({ filters, onChange, availableTypes, availableColors }: Props) {
  return (
    <div className="flex flex-wrap gap-3">
      <select
        value={filters.type}
        onChange={(e) => onChange({ ...filters, type: e.target.value })}
        className="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#FFD700] bg-white"
      >
        <option value="">All Types</option>
        {availableTypes.map((t) => (
          <option key={t} value={t}>
            {t.charAt(0) + t.slice(1).toLowerCase()}
          </option>
        ))}
      </select>

      <select
        value={filters.color}
        onChange={(e) => onChange({ ...filters, color: e.target.value })}
        className="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#FFD700] bg-white"
      >
        <option value="">All Colors</option>
        {availableColors.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      {(filters.type || filters.color) && (
        <button
          onClick={() => onChange({ type: "", color: "" })}
          className="text-sm text-gray-500 hover:text-gray-800 underline"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
