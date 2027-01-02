
"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import type {
  AdministrationPermission,
  AdministrationRoleRecord,
} from "./RoleTable";

export type RoleFormData = {
  name: string;
  permission_ids: number[];
};

type RoleFormProps = {
  role?: AdministrationRoleRecord | null;
  permissions: AdministrationPermission[];
  saving?: boolean;
  onSubmit: (data: RoleFormData) => Promise<void> | void;
  onCancel: () => void;
};

export function RoleForm({
  role,
  permissions,
  saving = false,
  onSubmit,
  onCancel,
}: RoleFormProps) {
  const [name, setName] = useState("");
  const [selectedPermissions, setSelectedPermissions] = useState<number[]>([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setName(role?.name ?? "");
    setSelectedPermissions(
      role?.permissions?.map((permission) => permission.id) ?? [],
    );
    setError("");
  }, [role]);

  const filteredPermissions = useMemo(() => {
    const query = search.trim().toLowerCase();

    return permissions.filter((permission) => {
      return (
        !query ||
        permission.name.toLowerCase().includes(query) ||
        permission.codename.toLowerCase().includes(query) ||
        permission.app_label.toLowerCase().includes(query)
      );
    });
  }, [permissions, search]);

  const groupedPermissions = useMemo(() => {
    return filteredPermissions.reduce<Record<string, AdministrationPermission[]>>(
      (groups, permission) => {
        const key = permission.app_label || "Other";
        groups[key] ??= [];
        groups[key].push(permission);
        return groups;
      },
      {},
    );
  }, [filteredPermissions]);

  function togglePermission(permissionId: number) {
    setSelectedPermissions((current) =>
      current.includes(permissionId)
        ? current.filter((id) => id !== permissionId)
        : [...current, permissionId],
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Role name is required.");
      return;
    }

    try {
      await onSubmit({
        name: name.trim(),
        permission_ids: selectedPermissions,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to save role.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-(--border) bg-(--card) p-6"
    >
      <div>
        <h3 className="text-lg font-semibold text-(--foreground)">
          {role ? "Edit role" : "Create role"}
        </h3>
        <p className="mt-1 text-sm text-(--muted-foreground)">
          Define a role and select the permissions it grants.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-600 dark:text-red-400"
        >
          {error}
        </div>
      )}

      <label className="block space-y-1.5">
        <span className="text-sm font-medium text-(--foreground)">
          Role name
        </span>
        <input
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="e.g. Receptionist"
          className="w-full rounded-xl border border-(--border) bg-(--background) px-3 py-2.5 text-sm text-(--foreground) outline-none focus:border-burgundy-700"
        />
      </label>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-(--foreground)">
            Permissions
          </p>
          <p className="text-xs text-(--muted-foreground)">
            {selectedPermissions.length} selected
          </p>
        </div>

        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search permissions..."
          className="rounded-xl border border-(--border) bg-(--background) px-3 py-2 text-sm text-(--foreground) outline-none focus:border-burgundy-700"
        />
      </div>

      <div className="max-h-105 space-y-4 overflow-y-auto rounded-xl border border-(--border) p-4">
        {Object.entries(groupedPermissions).length === 0 ? (
          <p className="text-sm text-(--muted-foreground)">
            No matching permissions found.
          </p>
        ) : (
          Object.entries(groupedPermissions).map(([group, items]) => (
            <section key={group}>
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-(--muted-foreground)">
                {group}
              </h4>

              <div className="grid gap-2 sm:grid-cols-2">
                {items.map((permission) => (
                  <label
                    key={permission.id}
                    className="flex cursor-pointer items-start gap-2 rounded-lg border border-(--border) p-3 hover:bg-(--background)"
                  >
                    <input
                      type="checkbox"
                      checked={selectedPermissions.includes(permission.id)}
                      onChange={() => togglePermission(permission.id)}
                      className="mt-0.5 accent-burgundy-700"
                    />
                    <span className="min-w-0">
                      <span className="block text-sm text-(--foreground)">
                        {permission.name}
                      </span>
                      <span className="mt-0.5 block break-all text-xs text-(--muted-foreground)">
                        {permission.codename}
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            </section>
          ))
        )}
      </div>

      <div className="flex justify-end gap-3 border-t border-(--border) pt-4">
        <button
          type="button"
          onClick={onCancel}
          disabled={saving}
          className="rounded-xl border border-(--border) px-4 py-2.5 text-sm font-medium text-(--foreground) hover:bg-(--background)"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={saving}
          className="rounded-xl bg-burgundy-700 px-5 py-2.5 text-sm font-medium text-white hover:opacity-90 disabled:opacity-60"
        >
          {saving ? "Saving..." : role ? "Save changes" : "Create role"}
        </button>
      </div>
    </form>
  );
}
