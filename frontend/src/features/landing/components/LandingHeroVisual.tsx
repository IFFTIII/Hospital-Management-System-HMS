
import { DashboardIcon } from "@/features/dashboard/components/DashboardIcon";

const visualItems = [
  {
    title: "Patients",
    subtitle: "Patient workflows",
    icon: "users" as const,
  },
  {
    title: "Appointments",
    subtitle: "Scheduling",
    icon: "calendar" as const,
  },
  {
    title: "Departments",
    subtitle: "Clinical services",
    icon: "activity" as const,
  },
  {
    title: "Administration",
    subtitle: "Workspace control",
    icon: "settings" as const,
  },
];

export function LandingHeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-lg lg:ml-auto">
      <div className="absolute -inset-5 rounded-[2.5rem] bg-burgundy-400/20 blur-2xl" />

      <div className="relative rounded-4xl border border-white/20 bg-white/10 p-4 shadow-2xl backdrop-blur-2xl sm:p-6">
        <div className="flex items-center justify-between border-b border-white/15 pb-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
              <DashboardIcon name="hospital" size={22} />
            </span>

            <div>
              <p className="text-sm font-bold text-white">
                Hospital Workspace
              </p>
              <p className="mt-0.5 text-[11px] text-white/60">
                Management overview
              </p>
            </div>
          </div>

          <span className="rounded-full border border-[#c3d1ae]/30 bg-[#c3d1ae]/15 px-3 py-1 text-[10px] font-bold text-[#d9e5c9]">
            HMS
          </span>
        </div>

        <div className="py-6">
          <p className="text-xs font-medium text-white/60">
            YOUR DIGITAL WORKSPACE
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-white">
            Everything in
            <span className="block text-[#c3d1ae]">one place.</span>
          </h2>
          <p className="mt-2 text-xs leading-6 text-white/65">
            A structured environment for hospital teams and administration.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {visualItems.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl border border-white/15 bg-white/7 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#c3d1ae]/40 hover:bg-white/12"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c3d1ae]/15 text-[#d4e0c1] transition-transform group-hover:scale-110">
                <DashboardIcon name={item.icon} size={20} />
              </span>

              <p className="mt-4 text-sm font-bold text-white">
                {item.title}
              </p>
              <p className="mt-1 text-[10px] text-white/55">
                {item.subtitle}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-black/10 p-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sage-500/25 text-[#c3d1ae]">
            <DashboardIcon name="shield" size={20} />
          </span>
          <div>
            <p className="text-xs font-bold text-white">
              Organized access
            </p>
            <p className="mt-1 text-[10px] leading-4 text-white/55">
              A workspace built around hospital roles and responsibilities.
            </p>
          </div>
        </div>
      </div>

      <div className="absolute -right-3 -top-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-sage-500 text-white shadow-xl sm:-right-6">
        <DashboardIcon name="sparkles" size={25} />
      </div>
    </div>
  );
}
