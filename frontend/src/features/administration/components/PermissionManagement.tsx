
"use client";

import { useMemo, useState } from "react";
import type { AdministrationPermission } from "./RoleTable";

type PermissionManagementProps = {
  permissions: AdministrationPermission[];
  loading?: boolean;
};

export function PermissionManagement({
  permissions,
  loading = false,
}: PermissionManagementProps) {
  const [search, setSearch] = useState("");
  const [selectedApp, setSelectedApp] = useState("all");

  const applications = useMemo(
    () =>
      Array.from(new Set(permissions.map((permission) => permission.app_label)))
        .filter(Boolean)
        .sort(),
    [permissions],
  );

  const filteredPermissions = useMemo(() => {
    const query = search.trim().toLowerCase();

    return permissions.filter((permission) => {
      const matchesSearch =
        !query ||
        permission.name.toLowerCase().includes(query) ||
        permission.codename.toLowerCase().includes(query) ||
        permission.app_label.toLowerCase().includes(query);

      const matchesApp =
        selectedApp === "all" || permission.app_label === selectedApp;

      return matchesSearch && matchesApp;
    });
  }, [permissions, search, selectedApp]);

  if (loading) {
    return (
      <div className="rounded-2xl border border-(--border) bg-(--card) p-10 text-center text-sm text-(--muted-foreground)">
        Loading permissions...
      </div>
    );
  }

  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold text-(--foreground)">
          System permissions
        </h2>
        <p className="mt-1 text-sm text-(--muted-foreground)">
          Browse available permissions registered in the system.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-[1fr_220px]">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search permissions..."
          className="w-full rounded-xl border border-(--border) bg-(--card) px-4 py-3 text-sm text-(--foreground) outline-none focus:border-burgundy-700"
        />

        <select
          value={selectedApp}
          onChange={(event) => setSelectedApp(event.target.value)}
          className="rounded-xl border border-(--border) bg-(--card) px-4 py-3 text-sm text-(--foreground) outline-none"
        >
          <option value="all">All applications</option>
          {applications.map((application) => (
            <option key={application} value={application}>
              {application}
            </option>
          ))}
        </select>
      </div>

      <div className="flex justify-between text-sm text-(--muted-foreground)">
        <span>{filteredPermissions.length} permissions</span>
        <span>{applications.length} applications</span>
      </div>

      {filteredPermissions.length === 0 ? (
        <div className="rounded-2xl border border-(--border) bg-(--card) p-10 text-center text-sm text-(--muted-foreground)">
          No permissions match your search.
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-(--border) bg-(--card)">
          <div className="overflow-x-auto">
            <table className="w-full min-w-150 text-left text-sm">
              <thead className="bg-(--background)">
                <tr className="border-b border-(--border) text-xs uppercase tracking-wide text-(--muted-foreground)">
                  <th className="px-5 py-4">Permission</th>
                  <th className="px-5 py-4">Codename</th>
                  <th className="px-5 py-4">Application</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-(--border)">
                {filteredPermissions.map((permission) => (
                  <tr key={permission.id} className="hover:bg-(--background)/60">
                    <td className="px-5 py-4 font-medium text-(--foreground)">
                      {permission.name}
                    </td>
                    <td className="px-5 py-4">
                      <code className="rounded bg-(--background) px-2 py-1 text-xs text-(--muted-foreground)">
                        {permission.codename}
                      </code>
                    </td>
                    <td className="px-5 py-4">
                      <span className="rounded-full bg-sage-500/15 px-2.5 py-1 text-xs text-(--foreground)">
                        {permission.app_label}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
