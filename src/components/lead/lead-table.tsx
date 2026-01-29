"use client";

import { useMemo, useState } from "react";
import {
  ChatBubbleLeftRightIcon,
  ChevronDownIcon,
  ClipboardDocumentListIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";
import clsx from "clsx";
import {
  format,
  formatDistanceToNow,
  parseISO,
} from "date-fns";
import { useLeadStore, selectFilteredLeads } from "@/store/lead-store";
import { Lead, LeadStatus, ProductOffering, SalesSpoc } from "@/types";

const statusLabels: Record<LeadStatus, string> = {
  new: "New",
  "attempted-contact": "Attempted",
  qualified: "Qualified",
  "proposal-sent": "Proposal Sent",
  won: "Won",
  lost: "Lost",
  nurture: "Nurture",
};

const statusPills: Record<LeadStatus, string> = {
  new: "bg-brand-500/20 text-brand-100",
  "attempted-contact": "bg-warning/15 text-warning",
  qualified: "bg-brand-400/20 text-brand-100",
  "proposal-sent": "bg-brand-500/25 text-brand-50",
  won: "bg-success/15 text-success",
  lost: "bg-danger/15 text-danger",
  nurture: "bg-white/10 text-slate-100",
};

const statusOptions: LeadStatus[] = [
  "new",
  "attempted-contact",
  "qualified",
  "proposal-sent",
  "won",
  "lost",
  "nurture",
];

const getSalesName = (lead: Lead, salesTeam: SalesSpoc[]) => {
  const owner = salesTeam.find((member) => member.id === lead.salesSpocId);
  return owner?.name ?? "Unassigned";
};

const formatDatetime = (value?: string) => {
  if (!value) return "—";
  return format(parseISO(value), "dd MMM yyyy");
};

const formatRelative = (value?: string) => {
  if (!value) return "—";
  return `${formatDistanceToNow(parseISO(value), { addSuffix: true })}`;
};

export const LeadTable = () => {
  const leads = useLeadStore(selectFilteredLeads);
  const salesTeam = useLeadStore((state) => state.salesTeam);
  const updateStatus = useLeadStore((state) => state.updateStatus);
  const filters = useLeadStore((state) => state.filters);
  const setFilters = useLeadStore((state) => state.setFilters);
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);

  const uniqueStates = useMemo(
    () => Array.from(new Set(leads.map((lead) => lead.state))).sort(),
    [leads],
  );
  const uniqueProducts = useMemo(
    () => Array.from(new Set(leads.map((lead) => lead.productOffered))).sort(),
    [leads],
  );

  const selectedLead = useMemo(() => {
    const lead = leads.find((candidate) => candidate.id === selectedLeadId);
    if (!lead) return null;
    const owner = salesTeam.find((member) => member.id === lead.salesSpocId) ?? null;
    return { lead, owner };
  }, [leads, salesTeam, selectedLeadId]);

  const handleStatusChange = (lead: Lead, status: LeadStatus) => {
    updateStatus(
      lead.id,
      status,
      `Status updated to ${statusLabels[status]}`,
      "automation",
      "system-agent",
    );
  };

  return (
    <section className="rounded-3xl bg-white/90 p-6 shadow-card ring-1 ring-slate-200/60">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-950">
            Sales Lead Tracker
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Live pipeline across books, franchise, and academic services.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <FilterChip
            label="State"
            value={filters.states[0] ?? "All"}
            options={["All", ...uniqueStates]}
            onSelect={(value) =>
              setFilters({
                states: value === "All" ? [] : [value],
              })
            }
          />
          <FilterChip
            label="Product"
            value={filters.products[0] ?? "All"}
            options={["All", ...uniqueProducts]}
            onSelect={(value) =>
              setFilters({
                products:
                  value === "All"
                    ? []
                    : [value as ProductOffering],
              })
            }
          />
          <FilterChip
            label="Status"
            value={filters.statuses[0] ?? "All"}
            options={["All", ...statusOptions.map((status) => statusLabels[status])]}
            onSelect={(value) => {
              if (value === "All") {
                setFilters({ statuses: [] });
              } else {
                const status = (Object.entries(statusLabels).find(
                  ([, label]) => label === value,
                )?.[0] ?? "new") as LeadStatus;
                setFilters({ statuses: [status] });
              }
            }}
          />
        </div>
      </div>

      <div className="mt-6 overflow-x-auto scrollbar-thin">
        <table className="min-w-full text-left text-sm text-slate-600">
          <thead>
            <tr className="text-xs uppercase tracking-widest text-slate-400">
              <th className="pb-3 pr-4 font-semibold">School</th>
              <th className="pb-3 pr-4 font-semibold">Location</th>
              <th className="pb-3 pr-4 font-semibold">Owner</th>
              <th className="pb-3 pr-4 font-semibold">Product</th>
              <th className="pb-3 pr-4 font-semibold">Status</th>
              <th className="pb-3 pr-4 font-semibold">Last Activity</th>
              <th className="pb-3 pr-4 font-semibold">Next Follow-up</th>
              <th className="pb-3 pr-4 font-semibold">Priority</th>
              <th className="pb-3 pr-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="align-top">
            {leads.map((lead) => (
              <tr
                key={lead.id}
                className="border-t border-slate-200/60 transition hover:bg-brand-50/50"
              >
                <td className="py-4 pr-4">
                  <div className="font-semibold text-slate-900">{lead.schoolName}</div>
                  <p className="text-xs text-slate-500">{lead.schoolSpoc.name}</p>
                  <p className="mt-1 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-brand-700/70">
                    {lead.board} · {lead.segment}
                  </p>
                </td>
                <td className="py-4 pr-4">
                  <p className="font-medium text-slate-900">
                    {lead.city}, {lead.state}
                  </p>
                  <p className="text-xs text-slate-500">{lead.feesBracket}</p>
                </td>
                <td className="py-4 pr-4">
                  <p className="font-medium text-slate-900">
                    {getSalesName(lead, salesTeam)}
                  </p>
                  <p className="text-xs text-slate-500">
                    {salesTeam.find((member) => member.id === lead.salesSpocId)?.email ??
                      "—"}
                  </p>
                </td>
                <td className="py-4 pr-4">
                  <p className="font-medium text-slate-900">{lead.productOffered}</p>
                  <p className="text-xs text-slate-500">
                    {lead.tags.slice(0, 2).join(" · ")}
                  </p>
                </td>
                <td className="py-4 pr-4">
                  <div className="inline-flex items-center gap-2">
                    <span
                      className={clsx(
                        "rounded-full px-3 py-1 text-xs font-medium",
                        statusPills[lead.leadStatus],
                      )}
                    >
                      {statusLabels[lead.leadStatus]}
                    </span>
                    <div className="relative">
                      <select
                        className="appearance-none rounded-full border border-slate-200/70 bg-white px-3 py-1 text-xs font-medium text-slate-600 transition hover:border-brand-300 focus:border-brand-400 focus:outline-none"
                        value={lead.leadStatus}
                        onChange={(event) =>
                          handleStatusChange(lead, event.target.value as LeadStatus)
                        }
                      >
                        {statusOptions.map((status) => (
                          <option key={status} value={status}>
                            {statusLabels[status]}
                          </option>
                        ))}
                      </select>
                      <ChevronDownIcon className="pointer-events-none absolute right-2 top-1/2 h-3 w-3 -translate-y-1/2 text-slate-400" />
                    </div>
                  </div>
                </td>
                <td className="py-4 pr-4">
                  <p className="font-medium text-slate-900">
                    {formatRelative(lead.lastActivityAt)}
                  </p>
                  <p className="text-xs text-slate-500">
                    {lead.activities[0]?.note ?? "No recent activity"}
                  </p>
                </td>
                <td className="py-4 pr-4">
                  <p className="font-medium text-slate-900">
                    {formatDatetime(lead.nextFollowUpOn)}
                  </p>
                  <p className="text-xs text-slate-500">
                    {lead.nextFollowUpOn
                      ? formatRelative(lead.nextFollowUpOn)
                      : "No follow-up set"}
                  </p>
                </td>
                <td className="py-4 pr-4">
                  <span
                    className={clsx(
                      "inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest",
                      lead.priority === "high" && "bg-danger/15 text-danger",
                      lead.priority === "medium" && "bg-warning/15 text-warning",
                      lead.priority === "low" && "bg-brand-300/20 text-brand-700",
                    )}
                  >
                    {lead.priority}
                  </span>
                </td>
                <td className="py-4 pr-4">
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setSelectedLeadId(lead.id)}
                      className="inline-flex items-center gap-1 rounded-full border border-brand-200 bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-700 transition hover:bg-brand-500/20"
                    >
                      <ClipboardDocumentListIcon className="h-4 w-4" />
                      View
                    </button>
                    <a
                      href={`tel:${lead.contactPhone}`}
                      className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 transition hover:border-brand-400 hover:text-brand-600"
                    >
                      <PhoneIcon className="h-4 w-4" />
                      Call
                    </a>
                    <a
                      href={`mailto:${lead.contactEmail}`}
                      className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 transition hover:border-brand-400 hover:text-brand-600"
                    >
                      <ChatBubbleLeftRightIcon className="h-4 w-4" />
                      Email
                    </a>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedLead ? (
        <LeadDetailPanel
          lead={selectedLead.lead}
          owner={selectedLead.owner}
          onClose={() => setSelectedLeadId(null)}
        />
      ) : null}
    </section>
  );
};

const FilterChip = ({
  label,
  value,
  options,
  onSelect,
}: {
  label: string;
  value: string;
  options: string[];
  onSelect: (value: string) => void;
}) => (
  <label className="relative inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-widest text-slate-500">
    {label}
    <select
      className="appearance-none bg-transparent text-slate-800 focus:outline-none"
      value={value}
      onChange={(event) => onSelect(event.target.value)}
    >
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
    <ChevronDownIcon className="pointer-events-none h-3 w-3 text-slate-400" />
  </label>
);

const LeadDetailPanel = ({
  lead,
  owner,
  onClose,
}: {
  lead: Lead;
  owner: SalesSpoc | null;
  onClose: () => void;
}) => (
  <div className="mt-6 rounded-3xl border border-brand-100/40 bg-brand-50/40 p-6">
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <h3 className="text-lg font-semibold text-brand-900">{lead.schoolName}</h3>
        <p className="text-sm text-brand-700">
          {lead.city}, {lead.state} · {lead.board} · {lead.segment}
        </p>
      </div>
      <button
        onClick={onClose}
        className="rounded-full border border-brand-200 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-widest text-brand-600 transition hover:border-brand-400 hover:text-brand-700"
      >
        Close
      </button>
    </div>
    <div className="mt-4 grid gap-6 md:grid-cols-3">
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-widest text-brand-600">
          Sales SPOC
        </h4>
        <p className="mt-2 font-medium text-brand-900">
          {owner?.name ?? "Unassigned"}
        </p>
        <p className="text-sm text-brand-700">{owner?.email ?? "—"}</p>
        <p className="text-sm text-brand-700">{owner?.phone ?? "—"}</p>
      </div>
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-widest text-brand-600">
          School SPOC
        </h4>
        <p className="mt-2 font-medium text-brand-900">
          {lead.schoolSpoc.name}
        </p>
        <p className="text-sm text-brand-700">{lead.schoolSpoc.designation}</p>
        <p className="text-sm text-brand-700">{lead.schoolSpoc.email}</p>
        <p className="text-sm text-brand-700">{lead.schoolSpoc.phone}</p>
      </div>
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-widest text-brand-600">
          Pipeline Notes
        </h4>
        <p className="mt-2 text-sm text-brand-800">{lead.notes}</p>
        <p className="mt-2 text-xs uppercase tracking-widest text-brand-600">
          Tags: {lead.tags.join(" · ")}
        </p>
      </div>
    </div>
    <div className="mt-6">
      <h4 className="text-xs font-semibold uppercase tracking-widest text-brand-600">
        Activity Timeline
      </h4>
      <div className="mt-4 flex flex-col gap-3">
        {lead.activities.map((activity) => (
          <div
            key={activity.id}
            className="rounded-2xl border border-brand-100 bg-white/60 px-4 py-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs uppercase tracking-widest text-brand-600">
              <span>{statusLabels[activity.status]}</span>
              <span>{format(parseISO(activity.performedAt), "dd MMM yyyy HH:mm")}</span>
            </div>
            <p className="mt-1 text-sm text-brand-900">{activity.note}</p>
            <p className="text-xs text-brand-600/80">
              Channel: {activity.channel.toUpperCase()} · Owner: {activity.performedBy}
            </p>
          </div>
        ))}
      </div>
    </div>
  </div>
);
