"use client";

import { useMemo, useState } from "react";
import { FunnelIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { useLeadStore, selectMetrics } from "@/store/lead-store";

const STAT_LABELS: Record<
  keyof ReturnType<typeof selectMetrics>,
  { label: string; accent: string; unit: string }
> = {
  total: {
    label: "Total Leads",
    accent: "bg-brand-500/15 text-brand-100",
    unit: "Records",
  },
  won: {
    label: "Closed Won",
    accent: "bg-success/15 text-success",
    unit: "Deals",
  },
  lost: {
    label: "Closed Lost",
    accent: "bg-danger/15 text-danger",
    unit: "Deals",
  },
  active: {
    label: "In Pipeline",
    accent: "bg-brand-300/10 text-brand-100",
    unit: "Live",
  },
  conversion: {
    label: "Win Rate %",
    accent: "bg-brand-600/30 text-brand-50",
    unit: "%",
  },
  avgResponseTime: {
    label: "Avg. Cycle (days)",
    accent: "bg-brand-700/40 text-brand-50",
    unit: "Days",
  },
  highPriority: {
    label: "High Priority",
    accent: "bg-warning/15 text-warning",
    unit: "Leads",
  },
};

export const DashboardHeader = () => {
  const metrics = useLeadStore(selectMetrics);
  const setFilters = useLeadStore((state) => state.setFilters);
  const resetFilters = useLeadStore((state) => state.resetFilters);
  const [search, setSearch] = useState("");

  const handleSearch = (value: string) => {
    setSearch(value);
    setFilters({ search: value });
  };

  const statEntries = useMemo(
    () =>
      Object.entries(metrics).map(([key, value]) => ({
        key,
        value,
        ...STAT_LABELS[key as keyof typeof STAT_LABELS],
      })),
    [metrics],
  );

  return (
    <header className="glass-panel relative overflow-hidden rounded-3xl p-8 text-slate-100">
      <div className="absolute -right-32 top-0 h-56 w-56 rounded-full bg-brand-500/25 blur-3xl" />
      <div className="flex flex-col gap-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-brand-100/70">
              EduPipeline Agent
            </p>
            <h1 className="mt-3 text-3xl font-semibold text-white md:text-4xl">
              School Sales Command Center
            </h1>
            <p className="mt-2 max-w-3xl text-sm text-slate-200/80">
              Monitor lead velocity, orchestrate teams, and power up franchise,
              books, and services pipelines across India in one workspace.
            </p>
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-200">
            <FunnelIcon className="h-10 w-10 rounded-2xl bg-brand-500/20 p-2 text-brand-100" />
            <div>
              <span className="block text-xs uppercase tracking-widest text-slate-200/60">
                Live Pipeline Coverage
              </span>
              <p className="text-lg font-semibold text-white">
                {metrics.active} active leads
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <div className="relative w-full md:max-w-xl">
            <MagnifyingGlassIcon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-200/60" />
            <input
              value={search}
              onChange={(event) => handleSearch(event.target.value)}
              placeholder="Search by school, city, SPOC, or tags..."
              className="w-full rounded-2xl border border-white/10 bg-white/5 py-3 pl-12 pr-4 text-sm text-white outline-none transition focus:border-brand-400 focus:bg-white/10 focus:ring-2 focus:ring-brand-500/40"
            />
          </div>
          <button
            onClick={() => {
              setSearch("");
              resetFilters();
            }}
            className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-widest text-slate-200/80 transition hover:border-brand-400/60 hover:bg-brand-500/20 hover:text-white"
          >
            Reset Filters
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {statEntries.map((stat) => (
            <div
              key={stat.key}
              className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 shadow-inner shadow-black/10"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-200/70">
                {stat.label}
              </p>
              <p className="mt-3 flex items-baseline gap-2 text-2xl font-semibold text-white">
                {typeof stat.value === "number" ? stat.value : String(stat.value)}
                {stat.unit ? (
                  <span
                    className={`rounded-full px-3 py-1 text-xs uppercase tracking-wider ${stat.accent}`}
                  >
                    {stat.unit}
                  </span>
                ) : null}
              </p>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
};
