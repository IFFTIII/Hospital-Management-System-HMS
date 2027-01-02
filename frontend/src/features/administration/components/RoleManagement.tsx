
"use client";

import { useMemo, useState } from "react";
import { RoleForm, type RoleFormData } from "./RoleForm";
import { RoleTable, type AdministrationPermission, type AdministrationRoleRecord } from "./RoleTable";

type RoleManagementProps = {
  roles: AdministrationRoleRecord[];
  permissions: AdministrationPermission[];
  loading?: boolean;
  saving?: boolean;
  onCreate: (data: RoleFormData) => Promise<void> | void;
  onUpdate: (id: number, data: RoleFormData) => Promise<void> | void;
  onDelete: (role: AdministrationRoleRecord) => Promise<void> | void;
};

export function RoleManagement({
  roles,
  permissions,
  loading = false,
  saving = false,
  onCreate,
  onUpdate,
  onDelete,
}: RoleManagementProps) {
  const [search, setSearch] = useState("");
  const [selectedRole, setSelectedRole] = useState<AdministrationRoleRecord | null>(null);
  const [formOpen, setFormOpen] = useState(false);

  const filteredRoles = useMemo(() => {
    const query = search.trim().toLowerCase();

    return roles.filter((role) => {
      return (
        !query ||
        role.name.toLowerCase().includes(query) ||
        role.permissions.some((permission) =>
          permission.name.toLowerCase().includes(query),
        )
      );
    });
  }, [roles, search]);

  async function handleSubmit(data: RoleFormData) {
    if (selectedRole) {
      await onUpdate(selectedRole.id, data);
    } else {
      await onCreate(data);
    }

    setFormOpen(false);
    setSelectedRole(null);
  }

  async function handleDelete(role: AdministrationRoleRecord) {
    const confirmed = window.confirm(
      `Delete the "${role.name}" role? This action may be blocked if users are assigned to it.`,
    );

    if (confirmed) await onDelete(role);
  }

  return (
    <section className="space-y-5">
      {!formOpen ? (
        <>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-semibold text-(--foreground)">
                Role management
              </h2>
              <p className="mt-1 text-sm text-(--muted-foreground)">
                Manage staff roles and their access permissions.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setSelectedRole(null);
                setFormOpen(true);
              }}
              className="rounded-xl bg-burgundy-700 px-5 py-2.5 text-sm font-medium text-white hover:opacity-90"
            >
              + Create role
            </button>
          </div>

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search roles or permissions..."
            className="w-full rounded-xl border border-(--border) bg-(--card) px-4 py-3 text-sm text-(--foreground) outline-none focus:border-burgundy-700"
          />

          <RoleTable
            roles={filteredRoles}
            loading={loading}
            onEdit={(role) => {
              setSelectedRole(role);
              setFormOpen(true);
            }}
            onDelete={handleDelete}
          />
        </>
      ) : (
        <RoleForm
          role={selectedRole}
          permissions={permissions}
          saving={saving}
          onSubmit={handleSubmit}
          onCancel={() => {
            setFormOpen(false);
            setSelectedRole(null);
          }}
        />
      )}
    </section>
  );
}
