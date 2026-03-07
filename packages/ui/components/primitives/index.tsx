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
    // Updated to the sleek, white, thin-bordered look
    <ShadcnCard className={`bg-white border border-gray-200 shadow-sm rounded-xl ${className}`}>
      <CardContent className="p-5">
        {children}
      </CardContent>
    </ShadcnCard>
  );
}

// ─── PrimaryBtn (formerly GoldBtn) ───────────────────────────────────────────
interface PrimaryBtnProps {
  children:  React.ReactNode;
  onClick?:  () => void;
  small?:    boolean;
  outline?:  boolean;
  disabled?: boolean;
}
export function PrimaryBtn({ children, onClick, small, outline, disabled }: PrimaryBtnProps) {
  return (
    <Button
      onClick={onClick}
      disabled={disabled}
      size={small ? "sm" : "default"}
      variant={outline ? "outline" : "default"}
      className={
        outline
          // Sharp outline style
          ? "border-gray-300 text-gray-700 hover:bg-gray-50 hover:text-gray-900 font-bold"
          // Sharp solid style (Binance style dark button)
          : "bg-gray-900 text-white hover:bg-gray-800 font-bold shadow-sm"
      }
    >
      {children}
    </Button>
  );
}

// ─── Badge ───────────────────────────────────────────────────────────────────
interface BadgeProps { type: AlertType; }
export function Badge({ type }: BadgeProps) {
  // Updated to modern, standard UI alert colors with better contrast
  const styles: Record<AlertType, string> = {
    warning:  "bg-amber-100 text-amber-800 border-0",
    critical: "bg-red-100 text-red-800 border-0",
    insight:  "bg-blue-100 text-blue-800 border-0",
    positive: "bg-emerald-100 text-emerald-800 border-0",
  };
  return (
    <ShadcnBadge className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-md tracking-wide ${styles[type]}`}>
      {type.toUpperCase()}
    </ShadcnBadge>
  );
}

// ─── SectionTitle ─────────────────────────────────────────────────────────────
interface SectionTitleProps { children: React.ReactNode; }
export function SectionTitle({ children }: SectionTitleProps) {
  return (
    // Bumped to matching h2 header styles
    <h2 className="text-lg font-bold text-gray-900 mb-6">
      {children}
    </h2>
  );
}