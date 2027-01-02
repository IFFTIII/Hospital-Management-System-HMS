
"use client";

import { useMemo, useState } from "react";
import { UserForm, type UserFormData } from "./UserForm";
import { UserTable, type AdministrationRole, type AdministrationUser } from "./UserTable";

type UserManagementProps = {
  users: AdministrationUser[];
  roles: AdministrationRole[];
  loading?: boolean;
  saving?: boolean;
  onCreate: (data: UserFormData) => Promise<void> | void;
  onUpdate: (id: AdministrationUser["id"], data: UserFormData) => Promise<void> | void;
  onDeactivate: (user: AdministrationUser) => Promise<void> | void;
  onReactivate: (user: AdministrationUser) => Promise<void> | void;
};

export function UserManagement({
  users,
  roles,
  loading = false,
  saving = false,
  onCreate,
  onUpdate,
  onDeactivate,
  onReactivate,
}: UserManagementProps) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [selectedUser, setSelectedUser] = useState<AdministrationUser | null>(null);
  const [formOpen, setFormOpen] = useState(false);

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();

    return users.filter((user) => {
      const name = `${user.first_name} ${user.last_name}`.toLowerCase();

      const matchesSearch =
        !query ||
        name.includes(query) ||
        user.email.toLowerCase().includes(query) ||
        user.roles?.some((role) => role.name.toLowerCase().includes(query));

      const matchesStatus =
        status === "all" ||
        (status === "active" && user.is_active) ||
        (status === "inactive" && !user.is_active);

      return matchesSearch && matchesStatus;
    });
  }, [users, search, status]);

  function openCreateForm() {
    setSelectedUser(null);
    setFormOpen(true);
  }

  function openEditForm(user: AdministrationUser) {
    setSelectedUser(user);
    setFormOpen(true);
  }

  async function handleSubmit(data: UserFormData) {
    if (selectedUser) {
      await onUpdate(selectedUser.id, data);
    } else {
      await onCreate(data);
    }

    setFormOpen(false);
    setSelectedUser(null);
  }

  async function handleDeactivate(user: AdministrationUser) {
    const confirmed = window.confirm(
      `Deactivate the account for ${user.email}?`,
    );

    if (confirmed) await onDeactivate(user);
  }

  async function handleReactivate(user: AdministrationUser) {
    const confirmed = window.confirm(
      `Reactivate the account for ${user.email}?`,
    );

    if (confirmed) await onReactivate(user);
  }

  return (
    <section className="space-y-5">
      {!formOpen ? (
        <>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-semibold text-(--foreground)">
                Staff accounts
              </h2>
              <p className="mt-1 text-sm text-(--muted-foreground)">
                Create, update and manage hospital staff accounts.
              </p>
            </div>

            <button
              type="button"
              onClick={openCreateForm}
              className="rounded-xl bg-burgundy-700 px-5 py-2.5 text-sm font-medium text-white hover:opacity-90"
            >
              + Add staff member
            </button>
          </div>

          <div className="flex flex-col gap-3 rounded-2xl border border-(--border) bg-(--card) p-4 sm:flex-row">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name, email or role..."
              className="min-w-0 flex-1 rounded-xl border border-(--border) bg-(--background) px-4 py-2.5 text-sm text-(--foreground) outline-none focus:border-burgundy-700"
            />

            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="rounded-xl border border-(--border) bg-(--background) px-4 py-2.5 text-sm text-(--foreground) outline-none"
            >
              <option value="all">All accounts</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          <div className="flex items-center justify-between text-sm text-(--muted-foreground)">
            <span>
              Showing {filteredUsers.length} of {users.length} accounts
            </span>
          </div>

          <UserTable
            users={filteredUsers}
            loading={loading}
            onEdit={openEditForm}
            onDeactivate={handleDeactivate}
            onReactivate={handleReactivate}
          />
        </>
      ) : (
        <UserForm
          user={selectedUser}
          roles={roles}
          saving={saving}
          onSubmit={handleSubmit}
          onCancel={() => {
            setFormOpen(false);
            setSelectedUser(null);
          }}
        />
      )}
    </section>
  );
}
