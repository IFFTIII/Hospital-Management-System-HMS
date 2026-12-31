import type { ReactNode } from "react";

interface PatientFormSectionProps {
  title: string;
  description: string;
  icon: ReactNode;
  children: ReactNode;
}

export function PatientFormSection({
  title,
  description,
  icon,
  children,
}: PatientFormSectionProps) {
  return (
    <section className="space-y-5 rounded-2xl border border-(--border) bg-(--surface) p-5 shadow-[0_8px_25px_rgba(35,20,25,0.04)] sm:p-6">
      <div className="flex items-center gap-3">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-(--secondary)/20 bg-(--secondary)/10 text-(--secondary)">
          {icon}
        </div>

        <div>
          <h2 className="text-base font-bold text-(--foreground)">
            {title}
          </h2>
          <p className="mt-1 text-xs text-(--muted)">
            {description}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {children}
      </div>
    </section>
  );
}