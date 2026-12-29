import type { HTMLAttributes } from "react";

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  width?: string;
  height?: string;
  rounded?: "sm" | "md" | "lg" | "full";
}

const radius = { sm: "rounded", md: "rounded-lg", lg: "rounded-xl", full: "rounded-full" };

export function Skeleton({ width = "100%", height = "1rem", rounded = "md", className = "", ...props }: SkeletonProps) {
  return <div {...props} aria-hidden="true" style={{ width, height, ...props.style }} className={`animate-pulse bg-[var(--hms-surface-muted)] ${radius[rounded]} ${className}`} />;
}
