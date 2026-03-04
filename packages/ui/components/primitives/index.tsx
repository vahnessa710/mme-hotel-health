import React from "react";
import { B } from "@repo/shared/tokens";
import type { AlertType } from "@repo/shared/schemas/hotel";

// ─── Card ────────────────────────────────────────────────────────────────────
interface CardProps {
  children: React.ReactNode;
  style?:   React.CSSProperties;
}
export function Card({ children, style = {} }: CardProps) {
  return (
    <div style={{ background: B.surface, borderRadius: 12, padding: 18, border: `1px solid ${B.border}`, ...style }}>
      {children}
    </div>
  );
}

// ─── GoldBtn ─────────────────────────────────────────────────────────────────
interface GoldBtnProps {
  children:  React.ReactNode;
  onClick?:  () => void;
  small?:    boolean;
  outline?:  boolean;
  disabled?: boolean;
}
export function GoldBtn({ children, onClick, small, outline, disabled }: GoldBtnProps) {
  return (
    <button onClick={onClick} disabled={disabled} style={{
      padding:      small ? "5px 12px" : "9px 18px",
      background:   outline ? "transparent" : B.gold,
      color:        outline ? B.gold : B.navy,
      border:       outline ? `1.5px solid ${B.gold}` : "none",
      borderRadius: 7, cursor: "pointer",
      fontWeight:   700, fontSize: small ? 11 : 13,
      fontFamily:   "inherit",
      opacity:      disabled ? 0.6 : 1,
    }}>{children}</button>
  );
}

// ─── Badge ───────────────────────────────────────────────────────────────────
interface BadgeProps { type: AlertType; }
export function Badge({ type }: BadgeProps) {
  const map: Record<AlertType, { bg: string; color: string }> = {
    warning:  { bg: B.amberBg, color: B.amber },
    critical: { bg: B.redBg,   color: B.red   },
    insight:  { bg: B.goldBg,  color: B.gold  },
    positive: { bg: B.greenBg, color: B.green },
  };
  const s = map[type];
  return (
    <span style={{ background: s.bg, color: s.color, fontSize: 10, padding: "2px 8px", borderRadius: 99, fontWeight: 700 }}>
      {type.toUpperCase()}
    </span>
  );
}

// ─── SectionTitle ─────────────────────────────────────────────────────────────
interface SectionTitleProps { children: React.ReactNode; }
export function SectionTitle({ children }: SectionTitleProps) {
  return <p style={{ fontWeight: 700, fontSize: 13, marginBottom: 14, color: B.navy }}>{children}</p>;
}