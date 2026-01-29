"use client";

import { FormEvent, useMemo, useState } from "react";
import { SparklesIcon } from "@heroicons/react/24/outline";
import {
  boardOptions,
  indiaStatesAndCities,
  priorityOptions,
  segmentOptions,
} from "@/data/geo";
import { useLeadStore } from "@/store/lead-store";
import { productCatalog } from "@/data/seed";

const sources = [
  "Auto Prospecting",
  "Campaign",
  "Referral",
  "Inbound",
] as const;

export const LeadGenerationPanel = () => {
  const bulkAddLeads = useLeadStore((state) => state.bulkAddLeads);
  const salesTeam = useLeadStore((state) => state.salesTeam);

  const [state, setState] = useState<keyof typeof indiaStatesAndCities>("Maharashtra");
  const [city, setCity] = useState(indiaStatesAndCities["Maharashtra"][0]);
  const [board, setBoard] = useState<(typeof boardOptions)[number]>("CBSE");
  const [segment, setSegment] = useState<(typeof segmentOptions)[number]>("K-12");
  const [product, setProduct] =
    useState<(typeof productCatalog)[number]>(productCatalog[0]);
  const [priority, setPriority] = useState<(typeof priorityOptions)[number]>("high");
  const [source, setSource] = useState<(typeof sources)[number]>("Auto Prospecting");
  const [volume, setVolume] = useState(6);
  const [salesSpocId, setSalesSpocId] = useState(salesTeam[0]?.id ?? "");
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const cities = useMemo(() => indiaStatesAndCities[state], [state]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const leads = bulkAddLeads({
      state,
      city,
      board,
      segment,
      product,
      volume,
      priority,
      source,
      salesSpocId,
    });
    setSuccessMessage(`${leads.length} new leads generated for ${city}, ${state}.`);
    setTimeout(() => setSuccessMessage(null), 4000);
  };

  return (
    <section className="rounded-3xl bg-slate-950/40 p-6 shadow-card ring-1 ring-white/5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-white">
            Automated Lead Generation
          </h2>
          <p className="mt-1 text-sm text-slate-300/80">
            Prospect curated schools by region, segment, and product need. The agent
            enriches SPOC details and tags leads for instant routing.
          </p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/40 bg-brand-500/20 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-brand-100">
          <SparklesIcon className="h-4 w-4" />
          AI Prospecting
        </span>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4"
      >
        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold uppercase tracking-widest text-slate-300/70">
            State
          </label>
          <select
            className="rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none transition hover:border-brand-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-500/30"
            value={state}
            onChange={(event) => {
              const newState = event.target.value as keyof typeof indiaStatesAndCities;
              setState(newState);
              setCity(indiaStatesAndCities[newState][0]);
            }}
          >
            {Object.keys(indiaStatesAndCities).map((stateName) => (
              <option key={stateName} value={stateName}>
                {stateName}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold uppercase tracking-widest text-slate-300/70">
            City
          </label>
          <select
            className="rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none transition hover:border-brand-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-500/30"
            value={city}
            onChange={(event) => setCity(event.target.value)}
          >
            {cities.map((cityName) => (
              <option key={cityName} value={cityName}>
                {cityName}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold uppercase tracking-widest text-slate-300/70">
            Board
          </label>
          <select
            className="rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none transition hover:border-brand-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-500/30"
            value={board}
            onChange={(event) => setBoard(event.target.value as (typeof boardOptions)[number])}
          >
            {boardOptions.map((boardName) => (
              <option key={boardName} value={boardName}>
                {boardName}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold uppercase tracking-widest text-slate-300/70">
            Segment
          </label>
          <select
            className="rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none transition hover:border-brand-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-500/30"
            value={segment}
            onChange={(event) =>
              setSegment(event.target.value as (typeof segmentOptions)[number])
            }
          >
            {segmentOptions.map((segmentOption) => (
              <option key={segmentOption} value={segmentOption}>
                {segmentOption}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold uppercase tracking-widest text-slate-300/70">
            Product
          </label>
          <select
            className="rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none transition hover:border-brand-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-500/30"
            value={product}
            onChange={(event) =>
              setProduct(event.target.value as (typeof productCatalog)[number])
            }
          >
            {productCatalog.map((productName) => (
              <option key={productName} value={productName}>
                {productName}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold uppercase tracking-widest text-slate-300/70">
            Priority
          </label>
          <select
            className="rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none transition hover:border-brand-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-500/30"
            value={priority}
            onChange={(event) =>
              setPriority(event.target.value as (typeof priorityOptions)[number])
            }
          >
            {priorityOptions.map((priorityOption) => (
              <option key={priorityOption} value={priorityOption}>
                {priorityOption}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold uppercase tracking-widest text-slate-300/70">
            Source
          </label>
          <select
            className="rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none transition hover:border-brand-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-500/30"
            value={source}
            onChange={(event) => setSource(event.target.value as (typeof sources)[number])}
          >
            {sources.map((sourceOption) => (
              <option key={sourceOption} value={sourceOption}>
                {sourceOption}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold uppercase tracking-widest text-slate-300/70">
            Volume
          </label>
          <input
            type="number"
            min={1}
            max={50}
            value={volume}
            onChange={(event) => setVolume(Number(event.target.value))}
            className="rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none transition hover:border-brand-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-500/30"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold uppercase tracking-widest text-slate-300/70">
            Assign To
          </label>
          <select
            className="rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none transition hover:border-brand-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-500/30"
            value={salesSpocId}
            onChange={(event) => setSalesSpocId(event.target.value)}
          >
            {salesTeam.map((salesUser) => (
              <option key={salesUser.id} value={salesUser.id}>
                {salesUser.name} · {salesUser.territory.join(", ")}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            className="w-full rounded-2xl bg-brand-500 px-6 py-3 text-sm font-semibold uppercase tracking-widest text-white transition hover:bg-brand-400 focus:ring-4 focus:ring-brand-500/40"
          >
            Generate Leads
          </button>
        </div>
      </form>

      {successMessage ? (
        <div className="mt-4 rounded-2xl border border-success/30 bg-success/10 px-4 py-3 text-sm text-success">
          {successMessage}
        </div>
      ) : null}
    </section>
  );
};
