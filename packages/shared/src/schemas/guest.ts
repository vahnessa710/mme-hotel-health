export interface SentimentItem {
  label: string;
  value: number;
}

export interface ReviewTheme {
  theme: string;
  count: number;
  pos:   boolean;
}

export interface Upsell {
  trigger: string;
  offer:   string;
  action:  string;
}

export interface GuestData {
  sentiment:    SentimentItem[];
  reviewThemes: ReviewTheme[];
  upsells:      Upsell[];
}