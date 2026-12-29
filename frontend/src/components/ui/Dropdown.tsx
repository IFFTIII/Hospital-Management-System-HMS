"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";

export interface DropdownItem {
  label: string;
  onSelect: () => void;
  disabled?: boolean;
  destructive?: boolean;
}

export interface DropdownProps {
  trigger: ReactNode;
  items: readonly DropdownItem[];
  align?: "start" | "end";
  label?: string;
}

export function Dropdown({ trigger, items, align = "end", label = "Open menu" }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const handlePointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", handlePointer);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("pointerdown", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative inline-block">
      <button type="button" aria-label={label} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen((value) => !value)}>
        {trigger}
      </button>
      {open && (
        <div id={menuId} role="menu" className={`absolute z-50 mt-2 min-w-48 rounded-xl border border-[var(--hms-border)] bg-[var(--hms-surface)] p-1.5 shadow-xl ${align === "end" ? "right-0" : "left-0"}`}>
          {items.map((item) => (
            <button
              key={item.label}
              type="button"
              role="menuitem"
              disabled={item.disabled}
              onClick={() => { item.onSelect(); setOpen(false); }}
              className={`block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-[var(--hms-surface-muted)] disabled:opacity-50 ${item.destructive ? "text-red-600" : "text-[var(--hms-text)]"}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
