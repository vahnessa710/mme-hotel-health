import { B }                                        from "@repo/shared/tokens";
import type { Alert, KPI, Department, HotelData }  from "@repo/shared/schemas/hotel";
import type { Channel, ForecastDay, PricingRec,
              CompetitorRate, RevenueData }         from "@repo/shared/schemas/revenue";
import type { SentimentItem, ReviewTheme, Upsell,
              GuestData }                           from "@repo/shared/schemas/guest";
import type { MaintenanceItem, LabourData,
              EnergyOccDay, OperationsData }        from "@repo/shared/schemas/operations";
import type { AdCampaign, ConversionFunnel,
              EmailCampaign, Attribution,
              MarketingData }                       from "@repo/shared/schemas/marketing";
import type { LocalEvent, FlightArrival,
              WeatherDay, ExternalData }            from "@repo/shared/schemas/external";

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
  competitorRates: [
    { hotel: "Mantra Epping (Us)", stars: 5, rate: 285, diff:   0, position: "equal" },
    { hotel: "Sage Hotel Ringwood",stars: 4, rate: 249, diff:  36, position: "above" },
    { hotel: "Pullman Melbourne",  stars: 5, rate: 312, diff: -27, position: "below" },
    { hotel: "Novotel Forest Hill",stars: 4, rate: 231, diff:  54, position: "above" },
    { hotel: "Peppers Docklands",  stars: 5, rate: 298, diff: -13, position: "below" },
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

export const marketingData: MarketingData = {
  campaigns: [
    { name: "Melbourne Getaway",   channel: "Google", spend: 3200, revenue: 47800, roas: 14.9, conversions: 38, trend: "up"   },
    { name: "Spa Weekend Package", channel: "Meta",   spend: 1800, revenue: 22100, roas: 12.3, conversions: 19, trend: "up"   },
    { name: "Corporate Q1",        channel: "Google", spend: 2600, revenue: 18400, roas:  7.1, conversions: 14, trend: "down" },
    { name: "Last Minute March",   channel: "Meta",   spend:  900, revenue: 11200, roas: 12.4, conversions: 11, trend: "flat" },
  ],
  funnel: [
    { stage: "Website Visits",    count: 12400, pct: 100 },
    { stage: "Room Search",       count:  4800, pct:  39 },
    { stage: "Rate Page View",    count:  2100, pct:  17 },
    { stage: "Booking Started",   count:   840, pct:   7 },
    { stage: "Booking Confirmed", count:   310, pct: 2.5 },
  ],
  emails: [
    { name: "Pre-arrival upsell",  sent: 1240, openRate: 48, clickRate: 22, revenue: 8400  },
    { name: "Loyalty re-engage",   sent: 3800, openRate: 31, clickRate: 14, revenue: 12200 },
    { name: "Post-stay follow up", sent: 2100, openRate: 44, clickRate: 18, revenue: 4800  },
    { name: "March promo blast",   sent: 5600, openRate: 24, clickRate:  9, revenue: 9100  },
  ],
  attribution: [
    { channel: "Google Ads",   firstTouch: 38, lastTouch: 29, color: B.gold   },
    { channel: "Direct",       firstTouch: 22, lastTouch: 31, color: B.green  },
    { channel: "Meta Ads",     firstTouch: 18, lastTouch: 14, color: B.amber  },
    { channel: "Email",        firstTouch:  9, lastTouch: 17, color: B.navy   },
    { channel: "OTA Referral", firstTouch: 13, lastTouch:  9, color: "#b0a898"},
  ],
};

export const externalData: ExternalData = {
  events: [
    { name: "Australian Grand Prix",    date: "Fri 14 Mar", venue: "Albert Park",      type: "sports",         impact: "high",   occLift: 22 },
    { name: "Melbourne Food & Wine",    date: "Sat 15 Mar", venue: "CBD",              type: "expo",           impact: "high",   occLift: 18 },
    { name: "Coldplay Concert",         date: "Sun 16 Mar", venue: "MCG",              type: "concert",        impact: "medium", occLift: 11 },
    { name: "Labour Day Public Holiday",date: "Mon 10 Mar", venue: "Citywide",         type: "public-holiday", impact: "medium", occLift:  9 },
    { name: "Aus Tech Expo",            date: "Wed 12 Mar", venue: "Melbourne Convention Centre", type: "expo", impact: "low",  occLift:  5 },
  ],
  flights: [
    { time: "21:45", origin: "Sydney",    count: 186, terminal: "T2" },
    { time: "22:30", origin: "Brisbane",  count: 142, terminal: "T1" },
    { time: "23:05", origin: "Singapore", count:  98, terminal: "T3" },
    { time: "23:50", origin: "Auckland",  count:  74, terminal: "T3" },
  ],
  weather: [
    { day: "Mon", condition: "sunny",  high: 26, low: 14, spaLift: false },
    { day: "Tue", condition: "cloudy", high: 22, low: 13, spaLift: false },
    { day: "Wed", condition: "rainy",  high: 17, low: 11, spaLift: true  },
    { day: "Thu", condition: "rainy",  high: 16, low: 10, spaLift: true  },
    { day: "Fri", condition: "cloudy", high: 20, low: 12, spaLift: false },
    { day: "Sat", condition: "sunny",  high: 28, low: 15, spaLift: false },
    { day: "Sun", condition: "sunny",  high: 29, low: 16, spaLift: false },
  ],
};