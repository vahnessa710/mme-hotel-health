export interface Channel {
  name:  string;
  pct:   number;
  color: string;
}

export interface ForecastDay {
  day: string;
  occ: number;
  rev: number;
  [key: string]: string | number;
}

export interface PricingRec {
  room:        string;
  current:     string;
  recommended: string;
  reason:      string;
}

export interface RevenueData {
  channels:    Channel[];
  forecast:    ForecastDay[];
  pricingRecs: PricingRec[];
}