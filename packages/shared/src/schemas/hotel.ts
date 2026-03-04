export type AlertType = "warning" | "critical" | "insight" | "positive";

export interface KPI {
  label: string;
  value: string;
  sub:   string;
  up:    boolean;
}

export interface Alert {
  id:         number;
  type:       AlertType;
  icon:       string;
  msg:        string;
  dept:       string;
  time:       string;
  dismissed?: boolean;
}

export interface Department {
  name:  string;
  score: number;
  trend: string;
}

export interface HotelData {
  healthScore: number;
  kpis:        KPI[];
  alerts:      Alert[];
  depts:       Department[];
}