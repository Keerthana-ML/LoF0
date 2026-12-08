import type { ReactNode } from "react";

interface ClayCardProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "soft";
}

export function ClayCard({ children, className = "", variant = "default" }: ClayCardProps) {
  const baseClass = variant === "soft" ? "clay-card-soft" : "clay-card";
  return <div className={`${baseClass} rounded-3xl ${className}`}>{children}</div>;
}
