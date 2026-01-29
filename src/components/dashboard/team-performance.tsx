"use client";

import { useMemo, type ReactNode } from "react";
import {
  ArrowTrendingUpIcon,
  BoltIcon,
  ClockIcon,
  TrophyIcon,
} from "@heroicons/react/24/outline";
import { differenceInCalendarDays, parseISO } from "date-fns";
import { useLeadStore } from "@/store/lead-store";

export const TeamPerformance = () => {
  const salesTeam = useLeadStore((state) => state.salesTeam);
  const leads = useLeadStore((state) => state.leads);

  const performance = useMemo(
    () =>
      salesTeam.map((member) => {
        const owned = leads.filter((lead) => lead.salesSpocId === member.id);
        const won = owned.filter((lead) => lead.leadStatus === "won");
        const pipeline = owned.filter(
          (lead) => !["won", "lost"].includes(lead.leadStatus),
        );
        const averageCycle =
          owned.length > 0
            ? Math.round(
                owned.reduce((acc, lead) => {
                  const created = parseISO(lead.createdAt);
                  const last = parseISO(lead.lastActivityAt);
                  return acc + Math.max(1, differenceInCalendarDays(last, created));
                }, 0) / owned.length,
              )
            : 0;
        return {
          member,
          owned: owned.length,
          won: won.length,
          pipeline: pipeline.length,
          conversion: owned.length ? Math.round((won.length / owned.length) * 100) : 0,
          averageCycle,
        };
      }),
    [salesTeam, leads],
  );

  return (
    <section className="rounded-3xl bg-slate-950/50 p-6 text-slate-100 ring-1 ring-white/5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-white">
            Sales SPOC Performance
          </h2>
          <p className="mt-1 text-sm text-slate-300/80">
            Track productivity, conversion, and territory focus for every sales SPOC.
          </p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-success/40 bg-success/15 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-success">
          <TrophyIcon className="h-4 w-4" />
          Win Rate Pulse
        </span>
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {performance.map(({ member, owned, won, pipeline, conversion, averageCycle }) => (
          <article
            key={member.id}
            className="rounded-3xl border border-white/10 bg-white/5 p-5 transition hover:border-brand-300/60 hover:bg-brand-500/10"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold text-white">{member.name}</h3>
                <p className="text-xs uppercase tracking-widest text-slate-300/70">
                  Territories: {member.territory.join(", ")}
                </p>
                <p className="mt-1 text-sm text-slate-300/80">
                  Focus: {member.focusProducts.join(", ")}
                </p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest ${
                  member.active
                    ? "bg-success/15 text-success"
                    : "bg-slate-500/20 text-slate-300"
                }`}
              >
                {member.active ? "Active" : "On Hold"}
              </span>
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
              <Metric
                icon={<ArrowTrendingUpIcon className="h-4 w-4 text-brand-200" />}
                label="Owned Leads"
                value={owned}
              />
              <Metric
                icon={<TrophyIcon className="h-4 w-4 text-success" />}
                label="Won Deals"
                value={won}
              />
              <Metric
                icon={<BoltIcon className="h-4 w-4 text-warning" />}
                label="Live Pipeline"
                value={pipeline}
              />
              <Metric
                icon={<ClockIcon className="h-4 w-4 text-brand-100" />}
                label="Avg Cycle (days)"
                value={averageCycle}
              />
            </dl>
            <div className="mt-4 rounded-2xl border border-success/40 bg-success/10 px-4 py-3 text-sm font-semibold text-success">
              Conversion: {conversion}% · Historic Win Rate:{" "}
              {Math.round(member.winRate * 100)}%
            </div>
            <div className="mt-3 text-xs text-slate-300/70">
              <p>Email: {member.email}</p>
              <p>Phone: {member.phone}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

const Metric = ({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: number | string;
}) => (
  <div className="flex items-center gap-3 rounded-2xl bg-black/20 px-4 py-3">
    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-black/30">
      {icon}
    </div>
    <div>
      <p className="text-xs uppercase tracking-widest text-slate-300/70">{label}</p>
      <p className="text-base font-semibold text-white">{value}</p>
    </div>
  </div>
);
