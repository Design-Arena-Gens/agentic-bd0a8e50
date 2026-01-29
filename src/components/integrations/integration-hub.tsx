"use client";

import { FormEvent, useMemo, useState } from "react";
import {
  ArrowPathIcon,
  LinkIcon,
  LockClosedIcon,
  WifiIcon,
} from "@heroicons/react/24/outline";
import { formatDistanceToNow, parseISO } from "date-fns";
import { v4 as uuid } from "uuid";
import { useLeadStore } from "@/store/lead-store";

export const IntegrationHub = () => {
  const integrations = useLeadStore((state) => state.integrations);
  const automations = useLeadStore((state) => state.automations);
  const toggleIntegration = useLeadStore((state) => state.toggleIntegration);
  const updateIntegrationEndpoint = useLeadStore(
    (state) => state.updateIntegrationEndpoint,
  );
  const addAutomation = useLeadStore((state) => state.addAutomation);
  const toggleAutomation = useLeadStore((state) => state.toggleAutomation);
  const salesTeam = useLeadStore((state) => state.salesTeam);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [owner, setOwner] = useState(salesTeam[0]?.id ?? "");

  const renderSubtitle = (integrationId: string, lastSyncedAt?: string) =>
    lastSyncedAt
      ? `Last sync ${formatDistanceToNow(parseISO(lastSyncedAt), {
          addSuffix: true,
        })}`
      : "Sync pending";

  const automationSummary = useMemo(
    () =>
      automations.map((automation) => ({
        ...automation,
        triggerLabel: automation.trigger.replace("-", " "),
        actionsLabel: automation.actions
          .map((action) => action.type.replace("-", " "))
          .join(" · "),
      })),
    [automations],
  );

  const handleCreateAutomation = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !description.trim()) return;

    addAutomation({
      id: uuid(),
      name,
      description,
      trigger: "segment-match",
      actions: [
        { type: "assign-sales", salesSpocId: owner },
        {
          type: "send-email",
          subject: "New academic opportunity",
          channelId: integrations[1]?.id ?? "int-002",
        },
      ],
      active: true,
    });
    setName("");
    setDescription("");
  };

  return (
    <section className="rounded-3xl bg-white/95 p-6 shadow-card ring-1 ring-slate-200/60">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-950">
            Integrations & Automations
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Connect WhatsApp, email, CRM, and trigger automations aligned to India
            school buying cycles.
          </p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-slate-700">
          <WifiIcon className="h-4 w-4" />
          Always-On Sync
        </span>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {integrations.map((integration) => (
          <article
            key={integration.id}
            className="rounded-3xl border border-slate-200/70 bg-white p-5"
          >
            <header className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  {integration.name}
                </h3>
                <p className="text-xs uppercase tracking-widest text-slate-400">
                  {integration.provider} · {integration.primaryUsecase}
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  {renderSubtitle(integration.id, integration.lastSyncedAt)}
                </p>
              </div>
              <button
                onClick={() => toggleIntegration(integration.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-widest transition ${
                  integration.enabled
                    ? "bg-success/15 text-success"
                    : "bg-slate-200 text-slate-500"
                }`}
              >
                {integration.enabled ? "Enabled" : "Disabled"}
              </button>
            </header>

            <form
              className="mt-4 space-y-3 text-sm text-slate-600"
              onSubmit={(event: FormEvent<HTMLFormElement>) => {
                event.preventDefault();
                const target = event.target as typeof event.target & {
                  endpoint: { value: string };
                  apiKey?: { value: string };
                };
                updateIntegrationEndpoint(
                  integration.id,
                  target.endpoint.value,
                  target.apiKey?.value,
                );
              }}
            >
              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                  Endpoint
                </span>
                <div className="relative">
                  <input
                    name="endpoint"
                    defaultValue={integration.endpoint}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 pr-10 text-sm text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30"
                  />
                  <LinkIcon className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                </div>
              </label>
              {integration.provider !== "CRM" ? (
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                    API Key
                  </span>
                  <div className="relative">
                    <input
                      name="apiKey"
                      type="password"
                      defaultValue={integration.apiKey ?? ""}
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 pr-10 text-sm text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30"
                    />
                    <LockClosedIcon className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  </div>
                </label>
              ) : null}
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-2xl bg-brand-500 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-brand-400 focus:ring-4 focus:ring-brand-500/30"
              >
                <ArrowPathIcon className="h-4 w-4" />
                Save & Sync
              </button>
            </form>
          </article>
        ))}
      </div>

      <div className="mt-8 rounded-3xl border border-slate-200/70 bg-slate-50 p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Automation Recipes
            </h3>
            <p className="text-xs text-slate-500">
              Route leads based on territory, product interest, or inactivity. Chain
              actions across channels instantly.
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {automationSummary.map((automation) => (
            <article
              key={automation.id}
              className="rounded-2xl border border-slate-200 bg-white p-4"
            >
              <header className="flex items-start justify-between gap-3">
                <div>
                  <h4 className="font-semibold text-slate-900">{automation.name}</h4>
                  <p className="text-xs uppercase tracking-widest text-slate-400">
                    Trigger: {automation.triggerLabel}
                  </p>
                </div>
                <button
                  onClick={() => toggleAutomation(automation.id)}
                  className={`text-xs font-semibold uppercase tracking-widest ${
                    automation.active ? "text-success" : "text-slate-400"
                  }`}
                >
                  {automation.active ? "Active" : "Paused"}
                </button>
              </header>
              <p className="mt-2 text-sm text-slate-600">{automation.description}</p>
              <p className="mt-2 text-xs uppercase tracking-widest text-slate-400">
                Actions: {automation.actionsLabel}
              </p>
            </article>
          ))}
        </div>

        <form onSubmit={handleCreateAutomation} className="mt-6 grid gap-4 md:grid-cols-3">
          <label className="flex flex-col gap-1">
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Automation Name
            </span>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. Premium CBSE routing"
              className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30"
            />
          </label>
          <label className="flex flex-col gap-1 md:col-span-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Description
            </span>
            <input
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Define routing logic and communication steps…"
              className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Assign Owner
            </span>
            <select
              value={owner}
              onChange={(event) => setOwner(event.target.value)}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30"
            >
              {salesTeam.map((member) => (
                <option key={member.id} value={member.id}>
                  {member.name}
                </option>
              ))}
            </select>
          </label>
          <div className="flex items-end md:col-span-2">
            <button
              type="submit"
              className="w-full rounded-2xl bg-brand-500 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-brand-400 focus:ring-4 focus:ring-brand-500/30 md:w-auto md:px-6"
            >
              Create Automation
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

