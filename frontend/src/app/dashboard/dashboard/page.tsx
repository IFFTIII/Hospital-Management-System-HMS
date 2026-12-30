
"use client";

import { useAuth } from "@/features/auth/hooks/useAuth";
import { DashboardAccountOverview } from "@/features/dashboard/components/DashboardAccountOverview";
import { DashboardModuleGrid } from "@/features/dashboard/components/DashboardModuleGrid";
import { DashboardQuickActions } from "@/features/dashboard/components/DashboardQuickActions";
import { DashboardWelcome } from "@/features/dashboard/components/DashboardWelcome";

import type { DashboardNavigationItem } from "@/features/dashboard/types/dashboard-navigation.types";

const dashboardActions: DashboardNavigationItem[] = [
  {
    id: "change-password",
    title: "Change password",
    description: "Update your account password and security credentials.",
    href: "/dashboard/change-password",
    icon: "lock",
  },
];

export default function DashboardPage() {
  const { user } = useAuth();

  if (!user) {
    return null;
  }

  return (
    <div className="space-y-8">
      {/* Personalized welcome */}
      <DashboardWelcome user={user} />

      {/* Management modules */}
      <DashboardModuleGrid user={user} />

      {/* Frequently used actions */}
      <DashboardQuickActions user={user} actions={dashboardActions} />

      {/* Authenticated account details */}
      <DashboardAccountOverview user={user} />
    </div>
  );
}
