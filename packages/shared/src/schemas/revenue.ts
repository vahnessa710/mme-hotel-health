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

export interface CompetitorRate {
  hotel:    string;
  stars:    number;
  rate:     number;
  diff:     number;
  position: "above" | "below" | "equal";
}

export interface RevenueData {
  channels:        Channel[];
  forecast:        ForecastDay[];
  pricingRecs:     PricingRec[];
  competitorRates: CompetitorRate[];
}