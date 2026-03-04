export type Priority = "high" | "medium" | "low";

export interface MaintenanceItem {
  room:     string;
  issue:    string;
  priority: Priority;
}

export interface LabourData {
  days:     string[];
  needed:   number[];
  rostered: number[];
}

export interface EnergyOccDay {
  label:  string;
  energy: number;
  occ:    number;
}

export interface OperationsData {
  maintenance: MaintenanceItem[];
  labour:      LabourData;
  energyVsOcc: EnergyOccDay[];
}