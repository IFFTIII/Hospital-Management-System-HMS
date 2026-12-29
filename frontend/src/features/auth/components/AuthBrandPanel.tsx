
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
    <aside className="auth-brand-panel relative isolate hidden min-h-full flex-col justify-between overflow-hidden p-10 text-white lg:flex xl:p-12">
      {/* Ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-32 -z-10 size-96 rounded-full bg-[#c8dfc9]/15 blur-[100px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -right-32 -z-10 size-120 rounded-full bg-[#7d3d55]/50 blur-[100px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[35%] top-[38%] size-72 rounded-full bg-[#c8dfc9]/8 blur-[90px]"
      />

      {/* 3D orbital composition */}
      <div
        aria-hidden="true"
        className="hms-perspective pointer-events-none absolute -right-24 top-[15%] z-0 size-96"
      >
        <div className="hms-preserve-3d relative size-full motion-safe:animate-[float-slow_9s_ease-in-out_infinite]">
          <div className="absolute inset-5 rounded-full border border-white/10 shadow-[0_0_60px_rgba(200,223,201,0.06)] transform-[rotateX(65deg)_rotateZ(-25deg)] motion-safe:animate-[spin_35s_linear_infinite]" />

          <div className="absolute inset-14 rounded-full border border-[#c8dfc9]/20 shadow-[inset_0_0_30px_rgba(200,223,201,0.04)] transform-[rotateX(65deg)_rotateZ(-25deg)] motion-safe:animate-[spin_28s_linear_infinite_reverse]" />

          <div className="absolute inset-24 rounded-full border border-white/15 transform-[rotateX(65deg)_rotateZ(35deg)] motion-safe:animate-[spin_42s_linear_infinite]" />

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative flex size-36 items-center justify-center rounded-[2.5rem] border border-white/20 bg-white/10 shadow-[0_25px_70px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-2xl transform-[rotateX(12deg)_rotateY(-16deg)_rotateZ(-8deg)]">
              <div className="absolute inset-2 rounded-4xl border border-white/10 bg-linear-to-br from-white/15 via-transparent to-[#c8dfc9]/10" />

              <div className="absolute -right-2 -top-2 size-5 rounded-full border border-white/30 bg-[#c8dfc9] shadow-[0_0_25px_8px_rgba(200,223,201,0.25)]" />

              <svg
                viewBox="0 0 40 40"
                fill="none"
                className="relative size-16 text-[#c8dfc9] drop-shadow-[0_5px_12px_rgba(200,223,201,0.25)]"
              >
                <path
                  d="M16 5h8v11h11v8H24v11h-8V24H5v-8h11V5Z"
                  fill="currentColor"
                />
              </svg>
            </div>
          </div>

          {/* Orbital light points */}
          <div className="absolute right-[18%] top-[12%] size-3 rounded-full bg-[#c8dfc9] shadow-[0_0_25px_8px_rgba(200,223,201,0.3)] motion-safe:animate-pulse" />

          <div className="absolute bottom-[18%] left-[12%] size-2 rounded-full bg-white/80 shadow-[0_0_20px_5px_rgba(255,255,255,0.2)] motion-safe:animate-pulse" />

          <div className="absolute bottom-[12%] right-[20%] size-1.5 rounded-full bg-[#c8dfc9]/80 shadow-[0_0_15px_5px_rgba(200,223,201,0.2)] motion-safe:animate-ping" />
        </div>
      </div>

      {/* Additional decorative geometry */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-[23%] size-72 rounded-full border border-white/5 transform-[rotateX(65deg)_rotateZ(-25deg)]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[24%] left-[8%] size-28 rounded-full border border-[#c8dfc9]/10 shadow-[0_0_35px_rgba(200,223,201,0.04)] transform-[rotateX(65deg)_rotateZ(20deg)] motion-safe:animate-[float_7s_ease-in-out_infinite]"
      />

      <div className="relative z-10">
        {/* HMS identity */}
        <div className="flex items-center gap-3">
          <div className="group relative flex size-12 items-center justify-center rounded-2xl border border-white/25 bg-white/10 shadow-[0_12px_30px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:rotate-3 hover:bg-white/20">
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-2xl bg-linear-to-br from-white/20 to-transparent"
            />

            <svg
              viewBox="0 0 40 40"
              fill="none"
              className="relative size-7 drop-shadow-[0_3px_8px_rgba(255,255,255,0.2)]"
              aria-hidden="true"
            >
              <path
                d="M16 5h8v11h11v8H24v11h-8V24H5v-8h11V5Z"
                fill="currentColor"
              />
            </svg>
          </div>

          <div>
            <p className="text-lg font-extrabold tracking-wide">HMS</p>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/65">
              Hospital Management System
            </p>
          </div>
        </div>

        {/* Main message */}
        <div className="relative mt-16 max-w-lg xl:mt-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-white/90 shadow-[0_8px_25px_rgba(0,0,0,0.12)] backdrop-blur-xl">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full rounded-full bg-[#c8dfc9] opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-[#c8dfc9]" />
            </span>
            Connected care. Smarter operations.
          </span>

          <h1 className="mt-8 text-4xl font-extrabold leading-[1.15] tracking-[-0.04em] xl:text-5xl">
            Better coordination.
            <span className="mt-3 block bg-linear-to-r from-[#c8dfc9] via-[#e2eee2] to-white bg-clip-text text-transparent">
              Better hospital management.
            </span>
          </h1>

          <p className="mt-6 max-w-md text-sm leading-7 text-white/75 xl:text-base">
            A unified digital workspace designed to bring hospital teams,
            services, and daily operations together.
          </p>
        </div>

        {/* Platform feature cards */}
        <div className="mt-12 space-y-4">
          {platformFeatures.map((feature, index) => (
            <div
              key={feature.number}
              className="group relative flex gap-4 overflow-hidden rounded-2xl border border-white/10 bg-white/5.5 p-4 shadow-[0_12px_30px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-[#c8dfc9]/30 hover:bg-white/10 hover:shadow-[0_18px_35px_rgba(0,0,0,0.16)] motion-safe:animate-[fade-in_700ms_ease-out_both]"
              style={{
                animationDelay: `${index * 120}ms`,
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-1 origin-bottom scale-y-0 bg-[#c8dfc9] transition-transform duration-500 group-hover:scale-y-100"
              />

              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-xs font-bold text-[#c8dfc9] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-all duration-500 group-hover:rotate-3 group-hover:bg-[#c8dfc9]/15">
                {feature.number}
              </div>

              <div className="min-w-0">
                <h2 className="text-sm font-bold text-white">
                  {feature.title}
                </h2>

                <p className="mt-1 text-xs leading-5 text-white/65">
                  {feature.description}
                </p>
              </div>

              <span
                aria-hidden="true"
                className="ml-auto self-center text-lg text-white/30 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#c8dfc9]"
              >
                →
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 mt-12 border-t border-white/15 pt-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs leading-5 text-white/55">
            Secure hospital access
            <span className="mx-2 text-[#c8dfc9]/70">·</span>
            Connected workflows
          </p>

          <div
            aria-hidden="true"
            className="flex items-center gap-1.5"
          >
            <span className="size-1.5 rounded-full bg-[#c8dfc9]" />
            <span className="size-1.5 rounded-full bg-white/40" />
            <span className="size-1.5 rounded-full bg-white/20" />
          </div>
        </div>
      </div>
    </aside>
  );
}
