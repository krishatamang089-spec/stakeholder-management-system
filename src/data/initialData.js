export const CATEGORIES = [
  "Academic",
  "Government",
  "Investor",
  "Private Enterprise",
  "Technology Company",
  "Development Partner",
];

export const initialStakeholders = [
  { id: "S-001", name: "Asha Gurung", org: "Himal Tech College", category: "Academic", email: "asha.gurung@example.com", phone: "98XXXXXXXX", status: "Active" },
  { id: "S-002", name: "Bikram Thapa", org: "Everest Digital Pvt. Ltd.", category: "Private Enterprise", email: "bikram.thapa@example.com", phone: "98XXXXXXXX", status: "Active" },
  { id: "S-003", name: "Sunita Rai", org: "Ministry Liaison Office", category: "Government", email: "sunita.rai@example.com", phone: "98XXXXXXXX", status: "Active" },
  { id: "S-004", name: "Rajan Shrestha", org: "Koshi Capital Partners", category: "Investor", email: "rajan.shrestha@example.com", phone: "98XXXXXXXX", status: "Inactive" },
  { id: "S-005", name: "Maya Tamang", org: "Digital Futures Foundation", category: "Development Partner", email: "maya.tamang@example.com", phone: "98XXXXXXXX", status: "Active" },
  { id: "S-006", name: "Dipesh Karki", org: "Lumbini Software House", category: "Technology Company", email: "dipesh.karki@example.com", phone: "98XXXXXXXX", status: "Active" },
];

export const initialEngagements = [
  { id: 1, stakeholderId: "S-001", date: "2026-10-05", type: "Meeting", summary: "Discussed participation in the academic sector consultation.", feedback: "Positive" },
  { id: 2, stakeholderId: "S-004", date: "2026-10-02", type: "Email", summary: "Investor briefing invitation sent", feedback: "Awaiting reply" },
  { id: 3, stakeholderId: "S-003", date: "2026-09-29", type: "Phone call", summary: "Policy dialogue date proposed", feedback: "Positive" },
  { id: 4, stakeholderId: "S-006", date: "2026-09-24", type: "Event", summary: "Technology partner workshop held", feedback: "Positive" },
  { id: 5, stakeholderId: "S-005", date: "2026-09-21", type: "Meeting", summary: "Outreach campaign scope reviewed", feedback: "Neutral" },
  { id: 6, stakeholderId: "S-001", date: "2026-09-18", type: "Email", summary: "Shared the programme outline and invitation.", feedback: "Positive" },
  { id: 7, stakeholderId: "S-001", date: "2026-09-02", type: "Phone call", summary: "Introductory call. Follow-up agreed.", feedback: "Positive" },
];

export const initialPlans = [
  { id: "P-101", title: "Academic Sector Consultation", group: "Academic", date: "2026-10-12", lead: "Asha Gurung", approval: "Approved", progress: "In Progress" },
  { id: "P-102", title: "Investor Briefing Round 1", group: "Investor", date: "2026-10-20", lead: "Rajan Shrestha", approval: "Pending", progress: "Planned" },
  { id: "P-103", title: "Government Policy Dialogue", group: "Government", date: "2026-10-28", lead: "Sunita Rai", approval: "Pending", progress: "Planned" },
  { id: "P-104", title: "Technology Partner Workshop", group: "Technology Company", date: "2026-09-05", lead: "Dipesh Karki", approval: "Approved", progress: "Completed" },
  { id: "P-105", title: "Community Outreach Campaign", group: "Development Partner", date: "2026-11-15", lead: "Maya Tamang", approval: "Rejected", progress: "Planned" },
];

export const initialAudit = [
  { id: 1, date: "2026-10-01", planId: "P-105", planTitle: "Community Outreach Campaign", action: "Rejected", by: "Admin", comment: "Budget details missing" },
  { id: 2, date: "2026-09-22", planId: "P-101", planTitle: "Academic Sector Consultation", action: "Approved", by: "Admin", comment: "" },
  { id: 3, date: "2026-08-28", planId: "P-104", planTitle: "Technology Partner Workshop", action: "Approved", by: "Admin", comment: "" },
];

export const monthlyEngagements = [
  { name: "June", count: 6 },
  { name: "July", count: 9 },
  { name: "August", count: 12 },
  { name: "September", count: 17 },
  { name: "October", count: 14 },
];

export const typeEngagements = [
  { name: "Meetings", count: 21 },
  { name: "Emails", count: 18 },
  { name: "Phone calls", count: 11 },
  { name: "Events", count: 8 },
];

export const metricsByStakeholder = [
  { name: "Asha Gurung", category: "Academic", count: 14, last: "2026-10-05", next: "2026-10-12" },
  { name: "Bikram Thapa", category: "Private Enterprise", count: 11, last: "2026-09-30", next: "" },
  { name: "Sunita Rai", category: "Government", count: 10, last: "2026-09-29", next: "2026-10-28" },
  { name: "Dipesh Karki", category: "Technology Company", count: 9, last: "2026-09-24", next: "" },
  { name: "Maya Tamang", category: "Development Partner", count: 8, last: "2026-09-21", next: "" },
  { name: "Rajan Shrestha", category: "Investor", count: 6, last: "2026-10-02", next: "2026-10-20" },
];

export const recentActivity = [
  { date: "2026-10-05", text: "Meeting with Asha Gurung (Himal Tech College)" },
  { date: "2026-10-02", text: "Email sent to Rajan Shrestha about the investor briefing" },
  { date: "2026-09-29", text: "Phone call with Sunita Rai (Ministry Liaison Office)" },
  { date: "2026-09-24", text: "Workshop feedback received from Dipesh Karki" },
];
