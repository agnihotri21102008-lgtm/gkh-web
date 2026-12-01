"use client";

import { useMemo, useState } from "react";
import type { WorkItemRecord } from "@/types/works";
import type { Locale } from "@/lib/i18n/config";
import { WorkItem } from "./WorkItem";
import { WorksFilters } from "./WorksFilters";

export function WorksList({ locale, works }: { locale: Locale; works: WorkItemRecord[] }) {
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const categories = useMemo(
    () => [...new Set(works.map((w) => w.category).filter(Boolean))].sort(),
    [works],
  );

  const filtered = useMemo(() => {
    return works
      .filter((w) => statusFilter === "all" || w.status === statusFilter)
      .filter((w) => categoryFilter === "all" || w.category === categoryFilter)
      .sort((a, b) => (b.expenditureLakh ?? 0) - (a.expenditureLakh ?? 0));
  }, [works, statusFilter, categoryFilter]);

  if (works.length === 0) return null;

  return (
    <div className="space-y-4">
      <WorksFilters
        locale={locale}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        categoryFilter={categoryFilter}
        onCategoryChange={setCategoryFilter}
        categories={categories}
      />
      <ul className="space-y-3">
        {filtered.map((work) => (
          <WorkItem key={work.workId} work={work} locale={locale} />
        ))}
      </ul>
    </div>
  );
}
