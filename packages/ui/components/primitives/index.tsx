import React from "react";
import { Button }                        from "../ui/button";
import { Badge as ShadcnBadge }          from "../ui/badge";
import { Card as ShadcnCard, CardContent } from "../ui/card";
import type { AlertType }                from "@repo/shared/schemas/hotel";

// ─── Card ────────────────────────────────────────────────────────────────────
interface CardProps {
  children:  React.ReactNode;
  className?: string;
}
export function Card({ children, className = "" }: CardProps) {
  return (
    <ShadcnCard className={`bg-white border border-brand-border rounded-xl ${className}`}>
      <CardContent className="p-4">
        {children}
      </CardContent>
    </ShadcnCard>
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
    <Button
      onClick={onClick}
      disabled={disabled}
      size={small ? "sm" : "default"}
      variant={outline ? "outline" : "default"}
      className={
        outline
          ? "border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-navy font-bold"
          : "bg-brand-gold text-brand-navy hover:bg-brand-gold-light font-bold"
      }
    >
      {children}
    </Button>
  );
}

// ─── Badge ───────────────────────────────────────────────────────────────────
interface BadgeProps { type: AlertType; }
export function Badge({ type }: BadgeProps) {
  const styles: Record<AlertType, string> = {
    warning:  "bg-brand-amber-bg text-brand-amber border-0",
    critical: "bg-brand-red-bg text-brand-red border-0",
    insight:  "bg-brand-gold-bg text-brand-gold border-0",
    positive: "bg-brand-green-bg text-brand-green border-0",
  };
  return (
    <ShadcnBadge className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${styles[type]}`}>
      {type.toUpperCase()}
    </ShadcnBadge>
  );
}

// ─── SectionTitle ─────────────────────────────────────────────────────────────
interface SectionTitleProps { children: React.ReactNode; }
export function SectionTitle({ children }: SectionTitleProps) {
  return (
    <p className="font-bold text-sm text-brand-navy mb-3">
      {children}
    </p>
  );
}