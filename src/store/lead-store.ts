"use client";

import { addDays, differenceInCalendarDays } from "date-fns";
import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { v4 as uuid } from "uuid";
import {
  AutomationRecipe,
  IntegrationChannelConfig,
  Lead,
  LeadFilters,
  LeadStatus,
  ProductOffering,
  SalesSpoc,
} from "@/types";
import {
  defaultAutomations,
  defaultIntegrations,
  defaultLeads,
  defaultSalesTeam,
  productCatalog,
} from "@/data/seed";

interface LeadStoreState {
  leads: Lead[];
  salesTeam: SalesSpoc[];
  integrations: IntegrationChannelConfig[];
  automations: AutomationRecipe[];
  filters: LeadFilters;
}

interface LeadStoreActions {
  addLead: (lead: Omit<Lead, "id" | "createdAt" | "lastActivityAt">) => void;
  updateLead: (leadId: string, patch: Partial<Lead>) => void;
  updateStatus: (
    leadId: string,
    status: LeadStatus,
    note: string,
    channel: Lead["activities"][number]["channel"],
    performedBy: string,
  ) => void;
  bulkAddLeads: (
    segment: {
      state: string;
      city: string;
      board: Lead["board"];
      segment: Lead["segment"];
      product: ProductOffering;
      volume: number;
      priority: Lead["priority"];
      source: Lead["source"];
      salesSpocId: string;
    },
  ) => Lead[];
  assignSalesOwner: (leadIds: string[], salesSpocId: string) => void;
  setFilters: (filters: Partial<LeadFilters>) => void;
  resetFilters: () => void;
  toggleIntegration: (integrationId: string) => void;
  updateIntegrationEndpoint: (
    integrationId: string,
    endpoint: string,
    apiKey?: string,
  ) => void;
  addAutomation: (automation: AutomationRecipe) => void;
  toggleAutomation: (automationId: string) => void;
}

export type LeadStore = LeadStoreState & LeadStoreActions;

const defaultFilters: LeadFilters = {
  search: "",
  states: [],
  products: [],
  statuses: [],
  owners: [],
  priority: [],
};

export const useLeadStore = create<LeadStore>()(
  devtools((set, get) => ({
        leads: defaultLeads,
        salesTeam: defaultSalesTeam,
        integrations: defaultIntegrations,
        automations: defaultAutomations,
        filters: defaultFilters,
        addLead: (leadPayload) => {
          const newLead: Lead = {
            ...leadPayload,
            id: uuid(),
            createdAt: new Date().toISOString(),
            lastActivityAt: new Date().toISOString(),
            activities: [
              {
                id: `${leadPayload.schoolName}-${Date.now()}`,
                leadId: "",
                status: leadPayload.leadStatus,
                note: "Lead manually created.",
                performedBy: leadPayload.salesSpocId,
                performedAt: new Date().toISOString(),
                channel: "automation",
              },
            ],
          };
          newLead.activities = newLead.activities.map((activity) => ({
            ...activity,
            leadId: newLead.id,
          }));
          set({ leads: [newLead, ...get().leads] });
        },
        updateLead: (leadId, patch) => {
          set({
            leads: get().leads.map((lead) =>
              lead.id === leadId
                ? {
                    ...lead,
                    ...patch,
                    lastActivityAt: patch.lastActivityAt ?? lead.lastActivityAt,
                  }
                : lead,
            ),
          });
        },
        updateStatus: (leadId, status, note, channel, performedBy) => {
          set({
            leads: get().leads.map((lead) => {
              if (lead.id !== leadId) return lead;
              const updatedAt = new Date().toISOString();
              return {
                ...lead,
                leadStatus: status,
                lastActivityAt: updatedAt,
                activities: [
                  {
                    id: `${leadId}-${status}-${Date.now()}`,
                    leadId,
                    status,
                    note,
                    performedBy,
                    performedAt: updatedAt,
                    channel,
                  },
                  ...lead.activities,
                ],
              };
            }),
          });
        },
        bulkAddLeads: ({
          state,
          city,
          board,
          segment,
          product,
          volume,
          priority,
          source,
          salesSpocId,
        }) => {
          const leads: Lead[] = Array.from({ length: volume }).map((_, idx) => {
            const baseId = uuid();
            const schoolName = `${city} ${segment.replace("-", " ")} Academy ${
              idx + 1
            }`;
            const statusSequence: LeadStatus[] = [
              "new",
              "attempted-contact",
              "qualified",
              "proposal-sent",
              "won",
            ];
            const leadStatus: LeadStatus = statusSequence[idx % statusSequence.length];

            return {
              id: baseId,
              schoolName,
              city,
              state,
              board,
              studentStrength: Math.floor(Math.random() * 800) + 400,
              segment,
              feesBracket: ["Budget", "Mid-segment", "Premium"][
                Math.floor(Math.random() * 3)
              ] as Lead["feesBracket"],
              salesSpocId,
              schoolSpoc: {
                name: `Mr./Ms. ${["Iyer", "Patel", "Rao", "Khan", "Das"][
                  idx % 5
                ]}`,
                designation: "Principal",
                email: `principal${idx + 1}@${city
                  .toLowerCase()
                  .replace(/\s/g, "")}.edu.in`,
                phone: `+91-9${Math.floor(Math.random() * 1000000000)
                  .toString()
                  .padStart(9, "0")}`,
              },
              contactPhone: `+91-8${Math.floor(Math.random() * 1000000000)
                .toString()
                .padStart(9, "0")}`,
              contactEmail: `info${idx + 1}@${city
                .toLowerCase()
                .replace(/\s/g, "")}.edu.in`,
              productOffered: product,
              leadStatus,
              priority,
              source,
              lastActivityAt: new Date().toISOString(),
              createdAt: new Date().toISOString(),
              nextFollowUpOn: addDays(new Date(), 7).toISOString(),
              notes: `Auto generated lead for ${product}.`,
              tags: [state, product],
              activities: [
                {
                  id: `${baseId}-activity`,
                  leadId: baseId,
                  status: "new",
                  note: "Lead generated via automation pipeline.",
                  performedBy: salesSpocId,
                  performedAt: new Date().toISOString(),
                  channel: "automation",
                },
              ],
            };
          });
          set({ leads: [...leads, ...get().leads] });
          return leads;
        },
        assignSalesOwner: (leadIds, salesSpocId) => {
          set({
            leads: get().leads.map((lead) =>
              leadIds.includes(lead.id)
                ? { ...lead, salesSpocId, lastActivityAt: new Date().toISOString() }
                : lead,
            ),
          });
        },
        setFilters: (filters) =>
          set({ filters: { ...get().filters, ...filters } }),
        resetFilters: () => set({ filters: defaultFilters }),
        toggleIntegration: (integrationId) =>
          set({
            integrations: get().integrations.map((integration) =>
              integration.id === integrationId
                ? {
                    ...integration,
                    enabled: !integration.enabled,
                    lastSyncedAt: new Date().toISOString(),
                  }
                : integration,
            ),
          }),
        updateIntegrationEndpoint: (integrationId, endpoint, apiKey) =>
          set({
            integrations: get().integrations.map((integration) =>
              integration.id === integrationId
                ? {
                    ...integration,
                    endpoint,
                    apiKey: apiKey ?? integration.apiKey,
                    lastSyncedAt: new Date().toISOString(),
                  }
                : integration,
            ),
          }),
        addAutomation: (automation) =>
          set({ automations: [automation, ...get().automations] }),
        toggleAutomation: (automationId) =>
          set({
            automations: get().automations.map((automation) =>
              automation.id === automationId
                ? { ...automation, active: !automation.active }
                : automation,
            ),
          }),
      })),
);

export const selectFilteredLeads = (state: LeadStore) => {
  const { leads, filters } = state;
  return leads.filter((lead) => {
    if (
      filters.search &&
      !`${lead.schoolName} ${lead.city} ${lead.state} ${lead.schoolSpoc.name}`
        .toLowerCase()
        .includes(filters.search.toLowerCase())
    ) {
      return false;
    }
    if (filters.states.length && !filters.states.includes(lead.state)) {
      return false;
    }
    if (
      filters.statuses.length &&
      !filters.statuses.includes(lead.leadStatus)
    ) {
      return false;
    }
    if (
      filters.products.length &&
      !filters.products.includes(lead.productOffered)
    ) {
      return false;
    }
    if (
      filters.owners.length &&
      !filters.owners.includes(lead.salesSpocId)
    ) {
      return false;
    }
    if (
      filters.priority.length &&
      !filters.priority.includes(lead.priority)
    ) {
      return false;
    }
    return true;
  });
};

export const selectMetrics = (state: LeadStore) => {
  const leads = state.leads;
  const total = leads.length;
  const won = leads.filter((lead) => lead.leadStatus === "won").length;
  const lost = leads.filter((lead) => lead.leadStatus === "lost").length;
  const active = leads.filter(
    (lead) => !["won", "lost"].includes(lead.leadStatus),
  ).length;
  const conversion = total ? Math.round((won / total) * 100) : 0;
  const avgResponseTime = leads.length
    ? Math.round(
        leads.reduce((acc, lead) => {
          if (!lead.activities.length) return acc;
          const latest = lead.activities[0];
          const created = new Date(lead.createdAt);
          const updated = new Date(latest.performedAt);
          return acc + differenceInCalendarDays(updated, created);
        }, 0) / leads.length,
      )
    : 0;
  const highPriority = leads.filter((lead) => lead.priority === "high").length;
  return { total, won, lost, active, conversion, avgResponseTime, highPriority };
};

export const selectProducts = () => productCatalog;
