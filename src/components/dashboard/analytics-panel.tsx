"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useLeadStore } from "@/store/lead-store";
import { LeadStatus, ProductOffering } from "@/types";
import { productCatalog } from "@/data/seed";

const STATUS_ORDER: LeadStatus[] = [
  "new",
  "attempted-contact",
  "qualified",
  "proposal-sent",
  "won",
  "nurture",
  "lost",
];

const STATUS_COLORS: Record<LeadStatus, string> = {
  new: "#60A5FA",
  "attempted-contact": "#F97316",
  qualified: "#22D3EE",
  "proposal-sent": "#8B5CF6",
  won: "#34D399",
  lost: "#F87171",
  nurture: "#EAB308",
};

const PRODUCT_COLORS: Record<ProductOffering, string> = {
  Textbooks: "#1f5dff",
  "Digital Classroom": "#22d3ee",
  "Teacher Training": "#f97316",
  "School Franchise": "#facc15",
  "STEM Lab": "#ec4899",
  "Assessment Platform": "#34d399",
};

export const AnalyticsPanel = () => {
  const leads = useLeadStore((state) => state.leads);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const statusData = useMemo(
    () =>
      STATUS_ORDER.map((status) => ({
        status,
        value: leads.filter((lead) => lead.leadStatus === status).length,
      })),
    [leads],
  );

  const productData = useMemo(
    () =>
      productCatalog.map((product) => ({
        product,
        value: leads.filter((lead) => lead.productOffered === product).length,
      })),
    [leads],
  );

  const regionData = useMemo(() => {
    const stateMap = new Map<string, number>();
    leads.forEach((lead) => {
      stateMap.set(lead.state, (stateMap.get(lead.state) ?? 0) + 1);
    });
    return Array.from(stateMap.entries())
      .map(([state, value]) => ({ state, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);
  }, [leads]);

  if (!isMounted) {
    return (
      <section className="grid gap-4 lg:grid-cols-3">
        <div className="h-64 rounded-3xl bg-white/40" />
        <div className="h-64 rounded-3xl bg-white/40" />
        <div className="h-64 rounded-3xl bg-white/40" />
      </section>
    );
  }

  return (
    <section className="grid gap-6 lg:grid-cols-3">
      <div className="rounded-3xl bg-white/90 p-5 shadow-card ring-1 ring-slate-200/60">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-500">
            Pipeline by Stage
          </h3>
          <span className="text-xs font-medium text-slate-400">
            {leads.length} total
          </span>
        </div>
        <div className="mt-4 h-64">
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={statusData}
                dataKey="value"
                nameKey="status"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={4}
              >
                {statusData.map((item) => (
                  <Cell key={item.status} fill={STATUS_COLORS[item.status]} />
                ))}
              </Pie>
              <Tooltip
                cursor={{ fill: "rgba(15, 23, 42, 0.08)" }}
                contentStyle={{
                  background: "rgba(15,23,42,0.95)",
                  borderRadius: 16,
                  border: "1px solid rgba(148, 163, 184, 0.25)",
                  color: "white",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-slate-500">
          {statusData.map((item) => (
            <div key={item.status} className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: STATUS_COLORS[item.status] }}
              />
              {item.status.toUpperCase()} · {item.value}
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl bg-white/90 p-5 shadow-card ring-1 ring-slate-200/60">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-500">
            Product Interest Trends
          </h3>
          <span className="text-xs font-medium text-slate-400">
            {new Date().getFullYear()}
          </span>
        </div>
        <div className="mt-4 h-64">
          <ResponsiveContainer>
            <BarChart data={productData} barSize={28}>
              <CartesianGrid vertical={false} stroke="#E2E8F0" />
              <XAxis
                dataKey="product"
                tick={{ fontSize: 10, fill: "#64748B" }}
                axisLine={{ stroke: "#E2E8F0" }}
              />
              <YAxis
                tick={{ fontSize: 10, fill: "#64748B" }}
                axisLine={{ stroke: "#E2E8F0" }}
                allowDecimals={false}
              />
              <Tooltip
                cursor={{ fill: "rgba(37, 99, 235, 0.08)" }}
                contentStyle={{
                  background: "rgba(15,23,42,0.95)",
                  borderRadius: 16,
                  border: "1px solid rgba(148, 163, 184, 0.25)",
                  color: "white",
                }}
              />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                {productData.map((item) => (
                  <Cell key={item.product} fill={PRODUCT_COLORS[item.product]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-3xl bg-white/90 p-5 shadow-card ring-1 ring-slate-200/60">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-500">
            Top Performing Regions
          </h3>
          <span className="text-xs font-medium text-slate-400">Top 5</span>
        </div>
        <div className="mt-4 h-64">
          <ResponsiveContainer>
            <AreaChart data={regionData}>
              <defs>
                <linearGradient id="regionGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1f5dff" stopOpacity={0.9} />
                  <stop offset="100%" stopColor="#1f5dff" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke="#E2E8F0" />
              <XAxis
                dataKey="state"
                tick={{ fontSize: 10, fill: "#64748B" }}
                axisLine={{ stroke: "#E2E8F0" }}
              />
              <YAxis
                tick={{ fontSize: 10, fill: "#64748B" }}
                axisLine={{ stroke: "#E2E8F0" }}
                allowDecimals={false}
              />
              <Tooltip
                cursor={{ stroke: "#1f5dff", strokeWidth: 1, strokeDasharray: 4 }}
                contentStyle={{
                  background: "rgba(15,23,42,0.95)",
                  borderRadius: 16,
                  border: "1px solid rgba(148, 163, 184, 0.25)",
                  color: "white",
                }}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#1f5dff"
                strokeWidth={3}
                fill="url(#regionGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
};

