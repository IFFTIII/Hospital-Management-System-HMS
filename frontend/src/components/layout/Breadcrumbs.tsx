import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbsProps {
  items: readonly BreadcrumbItem[];
  className?: string;
}

export function Breadcrumbs({ items, className = "" }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={`mb-4 ${className}`}>
      <ol className="flex flex-wrap items-center gap-2 text-sm text-[var(--hms-text-muted)]">
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-2">
            {index > 0 && <span aria-hidden="true">/</span>}
            {item.href && index !== items.length - 1
              ? <Link href={item.href} className="hover:text-[var(--hms-primary)]">{item.label}</Link>
              : <span aria-current="page" className={index === items.length - 1 ? "font-medium text-[var(--hms-text)]" : ""}>{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
