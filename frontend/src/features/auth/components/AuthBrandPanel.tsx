const platformFeatures = [
  {
    number: "01",
    title: "Unified hospital operations",
    description: "A connected workspace for everyday hospital workflows.",
  },
  {
    number: "02",
    title: "Secure access management",
    description: "Role-aware access designed around responsible operations.",
  },
  {
    number: "03",
    title: "Connected departments",
    description: "A consistent experience across hospital departments.",
  },
];

export function AuthBrandPanel() {
  return (
    <aside className="auth-brand-panel hidden min-h-full flex-col justify-between p-10 text-white lg:flex xl:p-12">
      <div className="auth-brand-content">
        <div className="flex items-center gap-3">
          <div className="flex size-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 shadow-lg backdrop-blur">
            <svg
              viewBox="0 0 40 40"
              fill="none"
              className="size-7"
              aria-hidden="true"
            >
              <path
                d="M16 5h8v11h11v8H24v11h-8V24H5v-8h11V5Z"
                fill="currentColor"
              />
            </svg>
          </div>

          <div>
            <p className="text-lg font-extrabold tracking-wide">
              HMS
            </p>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/65">
              Hospital Management System
            </p>
          </div>
        </div>

        <div className="mt-20 max-w-lg xl:mt-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-white/85 backdrop-blur">
            <span className="size-2 rounded-full bg-[#b8d4bd]" />
            Connected care. Smarter operations.
          </span>

          <h1 className="mt-7 text-4xl font-extrabold leading-[1.15] tracking-tight xl:text-5xl">
            Better coordination.
            <span className="mt-2 block text-[#c8dfc9]">
              Better hospital management.
            </span>
          </h1>

          <p className="mt-6 max-w-md text-sm leading-7 text-white/75 xl:text-base">
            A unified digital workspace designed to bring hospital teams,
            services, and daily operations together.
          </p>
        </div>

        <div className="mt-12 space-y-6">
          {platformFeatures.map((feature) => (
            <div
              key={feature.number}
              className="auth-feature flex gap-4"
            >
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-xs font-bold text-[#c8dfc9]">
                {feature.number}
              </div>

              <div>
                <h2 className="text-sm font-bold">
                  {feature.title}
                </h2>
                <p className="mt-1 text-xs leading-5 text-white/65">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="auth-brand-content mt-12 border-t border-white/15 pt-5">
        <p className="text-xs text-white/55">
          Secure hospital access · Connected workflows · Responsible care
        </p>
      </div>
    </aside>
  );
}