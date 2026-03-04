import { B }                                        from "@repo/shared/tokens";
import type { Alert, KPI, Department, HotelData }  from "@repo/shared/schemas/hotel";
import type { Channel, ForecastDay, PricingRec,
              RevenueData }                         from "@repo/shared/schemas/revenue";
import type { SentimentItem, ReviewTheme, Upsell,
              GuestData }                           from "@repo/shared/schemas/guest";
import type { MaintenanceItem, LabourData,
              EnergyOccDay, OperationsData }        from "@repo/shared/schemas/operations";

export const hotelData: HotelData = {
  healthScore: 82,
  kpis: [
    { label: "Occupancy",       value: "76%",  sub: "▲ 4% vs last week",  up: true  },
    { label: "ADR",             value: "$285", sub: "▲ $12 vs last week", up: true  },
    { label: "RevPAR",          value: "$216", sub: "▲ 6% vs last week",  up: true  },
    { label: "Direct Bookings", value: "31%",  sub: "▼ 2% vs target",     up: false },
  ],
  alerts: [
    { id: 1, type: "warning",  icon: "⚠️", msg: "Room 412 HVAC flagged – 3rd complaint this week",                    dept: "Maintenance", time: "12m ago" },
    { id: 2, type: "insight",  icon: "💡", msg: "Late-flight arrivals tonight (23:00) – room service uplift +22%",    dept: "F&B",         time: "1h ago"  },
    { id: 3, type: "critical", icon: "🔴", msg: "OTA commission cost up 18% vs last month – direct booking slipping", dept: "Revenue",      time: "2h ago"  },
    { id: 4, type: "positive", icon: "✅", msg: "TripAdvisor score lifted to 4.7 (+0.2) – spa reviews driving it",   dept: "Guest Exp",   time: "3h ago"  },
    { id: 5, type: "warning",  icon: "⚠️", msg: "F&B staffing gap Friday dinner service – 2 FTE short vs forecast",  dept: "Operations",  time: "4h ago"  },
  ],
  depts: [
    { name: "Housekeeping", score: 88, trend: "+2" },
    { name: "F&B",          score: 74, trend: "-3" },
    { name: "Front Desk",   score: 68, trend: "-5" },
    { name: "Maintenance",  score: 79, trend: "+1" },
    { name: "Spa",          score: 94, trend: "+4" },
    { name: "Events",       score: 82, trend: "0"  },
  ],
};

export const revenueData: RevenueData = {
  channels: [
    { name: "Direct",      pct: 31, color: B.gold   },
    { name: "Booking.com", pct: 28, color: B.amber  },
    { name: "Expedia",     pct: 19, color: B.red    },
    { name: "Corporate",   pct: 14, color: B.green  },
    { name: "Other",       pct:  8, color: "#b0a898"},
  ],
  forecast: [
    { day: "Mon", occ: 68, rev: 195 },
    { day: "Tue", occ: 71, rev: 204 },
    { day: "Wed", occ: 79, rev: 228 },
    { day: "Thu", occ: 85, rev: 246 },
    { day: "Fri", occ: 94, rev: 276 },
    { day: "Sat", occ: 97, rev: 285 },
    { day: "Sun", occ: 72, rev: 208 },
  ],
  pricingRecs: [
    { room: "Deluxe King",   current: "$289", recommended: "$315", reason: "High demand Fri–Sat"      },
    { room: "Superior Twin", current: "$245", recommended: "$232", reason: "Low pace midweek"          },
    { room: "Suite",         current: "$485", recommended: "$520", reason: "Conference group arriving" },
  ],
};

export const guestData: GuestData = {
  sentiment: [
    { label: "Spa & Wellness",        value: 91 },
    { label: "Rooms & Housekeeping",  value: 87 },
    { label: "Overall",               value: 80 },
    { label: "F&B",                   value: 74 },
    { label: "Check-in / Front Desk", value: 68 },
  ],
  reviewThemes: [
    { theme: "Spa is exceptional",           count: 47, pos: true  },
    { theme: "Check-in wait times too long", count: 23, pos: false },
    { theme: "Room cleanliness praised",     count: 38, pos: true  },
    { theme: "Restaurant noise levels",      count: 15, pos: false },
    { theme: "Staff friendliness",           count: 52, pos: true  },
  ],
  upsells: [
    { trigger: "Late flight arrivals tonight", offer: "Room service bundle — +22% spend predicted", action: "Send via Duve"     },
    { trigger: "Guests with 3+ night stays",   offer: "Spa package pre-arrival upsell",             action: "Push notification" },
    { trigger: "Friday conference group",      offer: "Dinner reservation F&B package",             action: "Email via Duve"    },
  ],
};

export const operationsData: OperationsData = {
  energyVsOcc: [
    { label: "Mon", energy: 72, occ: 68 },
    { label: "Tue", energy: 74, occ: 71 },
    { label: "Wed", energy: 83, occ: 79 },
    { label: "Thu", energy: 88, occ: 85 },
    { label: "Fri", energy: 95, occ: 94 },
    { label: "Sat", energy: 91, occ: 97 },
    { label: "Sun", energy: 75, occ: 72 },
  ],
  maintenance: [
    { room: "412",   issue: "HVAC noise",             priority: "high"   },
    { room: "208",   issue: "Shower pressure low",    priority: "medium" },
    { room: "515",   issue: "TV remote unresponsive", priority: "low"    },
    { room: "Lobby", issue: "Entry door sensor",      priority: "high"   },
  ],
  labour: {
    days:     ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
    needed:   [12, 13, 14, 15, 18, 19, 13],
    rostered: [12, 13, 14, 15, 16, 19, 13],
  },
};