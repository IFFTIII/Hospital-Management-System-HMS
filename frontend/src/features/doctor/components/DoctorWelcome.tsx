"use client";

export function DoctorWelcome() {
  const today = new Intl.DateTimeFormat("en-PK", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  return (
    <section className="rounded-3xl border border-(--border) bg-(--surface) p-6">
      <p className="text-sm text-(--muted-foreground)">{today}</p>

      <h1 className="mt-2 text-2xl font-bold text-(--foreground)">
        Doctor Dashboard
      </h1>

      <p className="mt-2 text-sm text-(--muted-foreground)">
        Manage your appointments, patient queue and clinical consultations.
      </p>
    </section>
  );
}