export type LeadStatus =
  | "new"
  | "attempted-contact"
  | "qualified"
  | "proposal-sent"
  | "won"
  | "lost"
  | "nurture";

export type ProductOffering =
  | "Textbooks"
  | "Digital Classroom"
  | "Teacher Training"
  | "School Franchise"
  | "STEM Lab"
  | "Assessment Platform";

export interface StageActivity {
  id: string;
  leadId: string;
  status: LeadStatus;
  note: string;
  performedBy: string;
  performedAt: string; // ISO string
  channel: "call" | "email" | "meeting" | "whatsapp" | "event" | "automation";
}

export interface SchoolSpoc {
  name: string;
  designation?: string;
  email: string;
  phone: string;
}

export interface SalesSpoc {
  id: string;
  name: string;
  email: string;
  phone: string;
  territory: string[];
  focusProducts: ProductOffering[];
  active: boolean;
  winRate: number;
}

export interface Lead {
  id: string;
  schoolName: string;
  city: string;
  state: string;
  board: "CBSE" | "ICSE" | "State Board" | "IB" | "Cambridge";
  studentStrength: number;
  segment: "K-5" | "6-8" | "9-12" | "K-12";
  feesBracket: "Budget" | "Mid-segment" | "Premium";
  salesSpocId: string;
  schoolSpoc: SchoolSpoc;
  contactPhone: string;
  contactEmail: string;
  productOffered: ProductOffering;
  leadStatus: LeadStatus;
  priority: "high" | "medium" | "low";
  source: "Auto Prospecting" | "Campaign" | "Referral" | "Inbound";
  lastActivityAt: string; // ISO string
  createdAt: string;
  nextFollowUpOn?: string; // ISO string
  notes: string;
  tags: string[];
  activities: StageActivity[];
}

export interface IntegrationChannelConfig {
  id: string;
  name: string;
  provider: "WhatsApp" | "Email" | "SMS" | "CRM" | "Webhook";
  endpoint: string;
  apiKey?: string;
  enabled: boolean;
  primaryUsecase: string;
  lastSyncedAt?: string;
}

export interface AutomationRecipe {
  id: string;
  name: string;
  description: string;
  trigger:
    | "lead-created"
    | "status-changed"
    | "no-activity"
    | "high-priority"
    | "segment-match";
  actions: Array<
    | { type: "send-whatsapp"; template: string; channelId: string }
    | { type: "send-email"; subject: string; channelId: string }
    | { type: "assign-sales"; salesSpocId: string }
    | { type: "create-task"; dueInHours: number; ownerId: string }
  >;
  active: boolean;
}

export interface LeadFilters {
  search: string;
  states: string[];
  products: ProductOffering[];
  statuses: LeadStatus[];
  owners: string[];
  priority: Array<"high" | "medium" | "low">;
}

