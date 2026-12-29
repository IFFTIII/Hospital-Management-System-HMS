import type { HTMLAttributes } from "react";

export interface PageContainerProps extends HTMLAttributes<HTMLElement> {
  size?: "md" | "lg" | "xl" | "full";
}

const widths = { md: "max-w-3xl", lg: "max-w-5xl", xl: "max-w-7xl", full: "max-w-none" };

export function PageContainer({ size = "xl", className = "", children, ...props }: PageContainerProps) {
  return <main {...props} className={`mx-auto w-full ${widths[size]} px-4 py-6 sm:px-6 lg:px-8 ${className}`}>{children}</main>;
}
