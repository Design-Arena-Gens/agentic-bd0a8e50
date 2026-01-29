import { addDays, subDays } from "date-fns";
import {
  AutomationRecipe,
  IntegrationChannelConfig,
  Lead,
  LeadStatus,
  ProductOffering,
  SalesSpoc,
  StageActivity,
} from "@/types";

const now = new Date();

const makeActivity = (
  leadId: string,
  status: LeadStatus,
  performedBy: string,
  daysAgo: number,
  note: string,
  channel: StageActivity["channel"],
): StageActivity => ({
  id: `${leadId}-${status}-${daysAgo}`,
  leadId,
  status,
  performedBy,
  performedAt: subDays(now, daysAgo).toISOString(),
  note,
  channel,
});

export const defaultSalesTeam: SalesSpoc[] = [
  {
    id: "sales-001",
    name: "Aarav Shah",
    email: "aarav.shah@eduspark.in",
    phone: "+91-98980-12345",
    territory: ["Maharashtra", "Gujarat"],
    focusProducts: ["Textbooks", "Digital Classroom"],
    active: true,
    winRate: 0.38,
  },
  {
    id: "sales-002",
    name: "Meera Reddy",
    email: "meera.reddy@eduspark.in",
    phone: "+91-98490-98765",
    territory: ["Telangana", "Andhra Pradesh", "Karnataka"],
    focusProducts: ["School Franchise", "STEM Lab"],
    active: true,
    winRate: 0.44,
  },
  {
    id: "sales-003",
    name: "Kabir Singh",
    email: "kabir.singh@eduspark.in",
    phone: "+91-98110-45678",
    territory: ["Delhi", "Haryana", "Punjab"],
    focusProducts: ["Teacher Training", "Assessment Platform"],
    active: true,
    winRate: 0.31,
  },
  {
    id: "sales-004",
    name: "Nisha Patel",
    email: "nisha.patel@eduspark.in",
    phone: "+91-97250-24680",
    territory: ["Rajasthan", "Madhya Pradesh"],
    focusProducts: ["Digital Classroom", "Textbooks"],
    active: false,
    winRate: 0.26,
  },
];

const leadBuilder = (
  id: string,
  overrides: Partial<Lead> = {},
): Lead => ({
  id,
  schoolName: "Placeholder School",
  city: "Mumbai",
  state: "Maharashtra",
  board: "CBSE",
  studentStrength: 1200,
  segment: "K-12",
  feesBracket: "Mid-segment",
  salesSpocId: defaultSalesTeam[0].id,
  schoolSpoc: {
    name: "Raghav Iyer",
    designation: "Principal",
    email: "principal@mumbaischool.in",
    phone: "+91-98765-43210",
  },
  contactPhone: "+91-98765-43210",
  contactEmail: "info@mumbaischool.in",
  productOffered: "Digital Classroom",
  leadStatus: "qualified",
  priority: "medium",
  source: "Auto Prospecting",
  lastActivityAt: subDays(now, 2).toISOString(),
  createdAt: subDays(now, 30).toISOString(),
  nextFollowUpOn: addDays(now, 2).toISOString(),
  notes: "Interested in blended learning solutions across grades 6-10.",
  tags: ["CBSE", "Metro"],
  activities: [],
  ...overrides,
});

export const defaultLeads: Lead[] = [
  leadBuilder("lead-001", {
    schoolName: "Springfield International School",
    city: "Pune",
    state: "Maharashtra",
    board: "CBSE",
    studentStrength: 1600,
    segment: "K-12",
    salesSpocId: "sales-001",
    leadStatus: "proposal-sent",
    productOffered: "Digital Classroom",
    priority: "high",
    source: "Campaign",
    schoolSpoc: {
      name: "Prakash Kulkarni",
      designation: "Academic Director",
      email: "prakash.kulkarni@springfield.edu",
      phone: "+91-98220-11122",
    },
    contactEmail: "info@springfield.edu",
    contactPhone: "+91-98220-11122",
    createdAt: subDays(now, 18).toISOString(),
    lastActivityAt: subDays(now, 1).toISOString(),
    nextFollowUpOn: addDays(now, 1).toISOString(),
    notes:
      "Demo completed for middle school. Decision pending budget approval.",
    tags: ["Digital-first", "STEM"],
  }),
  leadBuilder("lead-002", {
    schoolName: "Green Valley High School",
    city: "Hyderabad",
    state: "Telangana",
    board: "ICSE",
    studentStrength: 900,
    segment: "6-8",
    feesBracket: "Premium",
    salesSpocId: "sales-002",
    leadStatus: "qualified",
    productOffered: "School Franchise",
    priority: "medium",
    source: "Referral",
    schoolSpoc: {
      name: "Anita D'Souza",
      designation: "Vice Principal",
      email: "anita.dsouza@greenvalley.edu",
      phone: "+91-98490-22334",
    },
    contactEmail: "hello@greenvalley.edu",
    contactPhone: "+91-98490-22334",
    createdAt: subDays(now, 35).toISOString(),
    lastActivityAt: subDays(now, 3).toISOString(),
    nextFollowUpOn: addDays(now, 3).toISOString(),
    notes:
      "Interested in franchise expansion in Cyberabad corridor. Needs detailed territory plan.",
    tags: ["Franchise", "Premium"],
  }),
  leadBuilder("lead-003", {
    schoolName: "Lotus Valley School",
    city: "Gurugram",
    state: "Haryana",
    studentStrength: 2100,
    segment: "9-12",
    feesBracket: "Premium",
    board: "CBSE",
    salesSpocId: "sales-003",
    leadStatus: "won",
    productOffered: "Assessment Platform",
    priority: "high",
    source: "Inbound",
    schoolSpoc: {
      name: "Manoj Bhatt",
      designation: "Head of Academics",
      email: "manoj.bhatt@lotusvalley.edu",
      phone: "+91-98110-55566",
    },
    contactEmail: "info@lotusvalley.edu",
    contactPhone: "+91-98110-55566",
    createdAt: subDays(now, 60).toISOString(),
    lastActivityAt: subDays(now, 6).toISOString(),
    nextFollowUpOn: addDays(now, 7).toISOString(),
    notes:
      "Contract signed for assessment platform across grades 9-12. Implementation kickoff pending.",
    tags: ["Assessment", "Premium"],
  }),
  leadBuilder("lead-004", {
    schoolName: "Bluebell Public School",
    city: "Jaipur",
    state: "Rajasthan",
    board: "State Board",
    studentStrength: 1100,
    segment: "K-5",
    feesBracket: "Mid-segment",
    salesSpocId: "sales-004",
    leadStatus: "attempted-contact",
    productOffered: "Textbooks",
    priority: "medium",
    source: "Auto Prospecting",
    schoolSpoc: {
      name: "Suman Goyal",
      designation: "Academic Coordinator",
      email: "suman.goyal@bluebell.edu",
      phone: "+91-97250-70711",
    },
    notes:
      "Requires bilingual textbooks. Need to re-establish contact with procurement team.",
    tags: ["Textbooks", "Bilingual"],
    createdAt: subDays(now, 10).toISOString(),
    lastActivityAt: subDays(now, 8).toISOString(),
    nextFollowUpOn: addDays(now, 5).toISOString(),
  }),
];

defaultLeads[0].activities = [
  makeActivity("lead-001", "new", "Aarav Shah", 15, "Lead auto-created from CBSE campaign.", "automation"),
  makeActivity("lead-001", "qualified", "Aarav Shah", 10, "Qualification call completed. Shared brochures.", "call"),
  makeActivity("lead-001", "proposal-sent", "Aarav Shah", 1, "Proposal emailed with cost breakdown.", "email"),
];

defaultLeads[1].activities = [
  makeActivity("lead-002", "new", "Meera Reddy", 33, "Lead referred by EduExpo contact.", "event"),
  makeActivity("lead-002", "attempted-contact", "Meera Reddy", 28, "Attempted contact. No response.", "call"),
  makeActivity("lead-002", "qualified", "Meera Reddy", 3, "Discovery call done. Need ROI deck.", "meeting"),
];

defaultLeads[2].activities = [
  makeActivity("lead-003", "qualified", "Kabir Singh", 45, "Lead qualified via inbound request form.", "automation"),
  makeActivity("lead-003", "proposal-sent", "Kabir Singh", 30, "Assessment pilot rolled out for grade 11.", "email"),
  makeActivity("lead-003", "won", "Kabir Singh", 7, "Contract signed. Implementation scheduled.", "meeting"),
];

defaultLeads[3].activities = [
  makeActivity("lead-004", "new", "Nisha Patel", 9, "Lead captured via auto-prospecting.", "automation"),
  makeActivity("lead-004", "attempted-contact", "Nisha Patel", 8, "Called reception. Shared contact details.", "call"),
];

export const defaultIntegrations: IntegrationChannelConfig[] = [
  {
    id: "int-001",
    name: "WhatsApp Business API",
    provider: "WhatsApp",
    endpoint: "https://api.whatsapp.com/send",
    enabled: true,
    primaryUsecase: "Automated follow-ups & reminders",
    apiKey: "••••••••••••",
    lastSyncedAt: subDays(now, 1).toISOString(),
  },
  {
    id: "int-002",
    name: "SendGrid Campaigns",
    provider: "Email",
    endpoint: "https://api.sendgrid.com/v3/marketing",
    enabled: true,
    primaryUsecase: "Nurture email journeys for school SPOCs",
    apiKey: "••••••••••••",
    lastSyncedAt: subDays(now, 2).toISOString(),
  },
  {
    id: "int-003",
    name: "Hubspot CRM Sync",
    provider: "CRM",
    endpoint: "https://api.hubapi.com/crm/v3",
    enabled: false,
    primaryUsecase: "Push won deals into corporate CRM",
  },
];

export const defaultAutomations: AutomationRecipe[] = [
  {
    id: "auto-001",
    name: "High priority follow-up",
    description:
      "Trigger WhatsApp reminder to sales SPOC when a high priority lead has no activity in 48 hours.",
    trigger: "no-activity",
    actions: [
      { type: "send-whatsapp", template: "Reminder: Follow-up pending", channelId: "int-001" },
      { type: "create-task", dueInHours: 12, ownerId: "sales-001" },
    ],
    active: true,
  },
  {
    id: "auto-002",
    name: "New franchise enquiry routing",
    description:
      "Assign franchise related leads in South India to Meera and send email acknowledgement to school SPOC.",
    trigger: "lead-created",
    actions: [
      { type: "assign-sales", salesSpocId: "sales-002" },
      { type: "send-email", subject: "Thanks for showing interest!", channelId: "int-002" },
    ],
    active: true,
  },
];

export const productCatalog: ProductOffering[] = [
  "Textbooks",
  "Digital Classroom",
  "Teacher Training",
  "School Franchise",
  "STEM Lab",
  "Assessment Platform",
];

