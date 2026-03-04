import { B } from "../tokens";

export const scoreColor = (s: number): string =>
  s >= 85 ? B.green : s >= 70 ? B.amber : B.red;

export const scoreBg = (s: number): string =>
  s >= 85 ? B.greenBg : s >= 70 ? B.amberBg : B.redBg;