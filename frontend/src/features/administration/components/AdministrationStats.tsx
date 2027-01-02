
type AdministrationStatsProps = {
  totalUsers: number;
  activeUsers: number;
  inactiveUsers: number;
  totalRoles: number;
};

const stats = [
  {
    key: "totalUsers",
    label: "Total Staff",
    description: "Registered staff accounts",
    icon: "♙",
  },
  {
    key: "activeUsers",
    label: "Active Accounts",
    description: "Currently active accounts",
    icon: "✓",
  },
  {
    key: "inactiveUsers",
    label: "Inactive Accounts",
    description: "Deactivated accounts",
    icon: "×",
  },
  {
    key: "totalRoles",
    label: "Total Roles",
    description: "Configured access roles",
    icon: "◆",
  },
] as const;

export function AdministrationStats({
  totalUsers,
  activeUsers,
  inactiveUsers,
  totalRoles,
}: AdministrationStatsProps) {
  const values = {
    totalUsers,
    activeUsers,
    inactiveUsers,
    totalRoles,
  };

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <article
          key={stat.key}
          className="rounded-2xl border border-(--border) bg-(--card) p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-(--muted-foreground)">
              {stat.label}
            </p>

            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-burgundy-700/10 text-lg text-burgundy-700 dark:bg-burgundy-400/10 dark:text-burgundy-400">
              {stat.icon}
            </span>
          </div>

          <p className="mt-4 text-3xl font-semibold tracking-tight text-(--foreground)">
            {values[stat.key]}
          </p>

          <p className="mt-2 text-xs text-(--muted-foreground)">
            {stat.description}
          </p>
        </article>
      ))}
    </section>
  );
}
