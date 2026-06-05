"use client";

import { memo } from "react";
import type { SortOption } from "@/types/crypto";
import { SORT_OPTIONS } from "@/utils/constants";
import Select from "@/components/UI/Select";

interface FilterControlsProps {
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
}

const FilterControls = memo(function FilterControls({
  sortBy,
  onSortChange,
}: FilterControlsProps) {
  return (
    <div className="flex items-center gap-3">
      <label className="text-sm text-gray-600 dark:text-gray-400 whitespace-nowrap">
        Sort by:
      </label>
      <Select
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value as SortOption)}
        options={SORT_OPTIONS}
        className="w-56"
      />
    </div>
  );
});

export default FilterControls;
