export interface AdCampaign {
  name:        string;
  channel:     "Google" | "Meta";
  spend:       number;
  revenue:     number;
  roas:        number;
  conversions: number;
  trend:       "up" | "down" | "flat";
}

export interface ConversionFunnel {
  stage: string;
  count: number;
  pct:   number;
}

export interface EmailCampaign {
  name:       string;
  sent:       number;
  openRate:   number;
  clickRate:  number;
  revenue:    number;
}

export interface Attribution {
  channel:    string;
  firstTouch: number;
  lastTouch:  number;
  color:      string;
}

export interface MarketingData {
  campaigns:  AdCampaign[];
  funnel:     ConversionFunnel[];
  emails:     EmailCampaign[];
  attribution: Attribution[];
}