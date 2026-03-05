export interface LocalEvent {
  name:       string;
  date:       string;
  venue:      string;
  type:       "sports" | "concert" | "expo" | "public-holiday";
  impact:     "high" | "medium" | "low";
  occLift:    number;
}

export interface FlightArrival {
  time:     string;
  origin:   string;
  count:    number;
  terminal: string;
}

export interface WeatherDay {
  day:       string;
  condition: "sunny" | "cloudy" | "rainy";
  high:      number;
  low:       number;
  spaLift:   boolean;
}

export interface ExternalData {
  events:   LocalEvent[];
  flights:  FlightArrival[];
  weather:  WeatherDay[];
}