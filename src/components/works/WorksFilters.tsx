"use client";

import type { Locale } from "@/lib/i18n/config";
import { Select } from "@/components/ui/Select";

interface WorksFiltersProps {
  locale: Locale;
  statusFilter: string;
  onStatusChange: (val: string) => void;
  categoryFilter: string;
  onCategoryChange: (val: string) => void;
  categories: string[];
}

export function WorksFilters({
  locale,
  statusFilter,
  onStatusChange,
  categoryFilter,
  onCategoryChange,
  categories,
}: WorksFiltersProps) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <Select
        id="works-status-filter"
        label={locale === "hi" ? "स्थिति" : "Status"}
        value={statusFilter}
        onChange={(e) => onStatusChange(e.target.value)}
      >
        <option value="all">{locale === "hi" ? "सभी काम" : "All works"}</option>
        <option value="ongoing">{locale === "hi" ? "जारी" : "Ongoing"}</option>
        <option value="completed">{locale === "hi" ? "पूरे हो चुके" : "Completed"}</option>
      </Select>
      <Select
        id="works-category-filter"
        label={locale === "hi" ? "श्रेणी" : "Category"}
        value={categoryFilter}
        onChange={(e) => onCategoryChange(e.target.value)}
      >
        <option value="all">{locale === "hi" ? "सभी श्रेणियाँ" : "All categories"}</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </Select>
    </div>
  );
}
