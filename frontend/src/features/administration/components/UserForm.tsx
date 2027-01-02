
"use client";

import { useEffect, useState, type FormEvent } from "react";
import type {
  AdministrationRole,
  AdministrationUser,
} from "./UserTable";

export type UserFormData = {
  email?: string;
  password?: string;
  first_name: string;
  last_name: string;
  groups: number[];
};

type UserFormProps = {
  user?: AdministrationUser | null;
  roles: AdministrationRole[];
  saving?: boolean;
  onSubmit: (data: UserFormData) => Promise<void> | void;
  onCancel: () => void;
};

export function UserForm({
  user,
  roles,
  saving = false,
  onSubmit,
  onCancel,
}: UserFormProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRoles, setSelectedRoles] = useState<number[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    setFirstName(user?.first_name ?? "");
    setLastName(user?.last_name ?? "");
    setEmail(user?.email ?? "");
    setPassword("");
    setSelectedRoles(user?.roles?.map((role) => role.id) ?? []);
    setError("");
  }, [user]);

  function toggleRole(roleId: number) {
    setSelectedRoles((current) =>
      current.includes(roleId)
        ? current.filter((id) => id !== roleId)
        : [...current, roleId],
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!firstName.trim() || !lastName.trim()) {
      setError("First name and last name are required.");
      return;
    }

    if (!email.trim()) {
      setError("Email address is required.");
      return;
    }

    if (!user && password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    try {
      await onSubmit({
        first_name: firstName.trim(),
        last_name: lastName.trim(),
        email: email.trim().toLowerCase(),
        ...(password ? { password } : {}),
        groups: selectedRoles,
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to save staff account.",
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-(--border) bg-(--card) p-6"
    >
      <div>
        <h3 className="text-lg font-semibold text-(--foreground)">
          {user ? "Edit staff account" : "Create staff account"}
        </h3>
        <p className="mt-1 text-sm text-(--muted-foreground)">
          Enter account details and assign the appropriate roles.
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

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1.5">
          <span className="text-sm font-medium text-(--foreground)">
            First name
          </span>
          <input
            required
            value={firstName}
            onChange={(event) => setFirstName(event.target.value)}
            className="w-full rounded-xl border border-(--border) bg-(--background) px-3 py-2.5 text-sm text-(--foreground) outline-none focus:border-burgundy-700"
            placeholder="First name"
          />
        </label>

        <label className="space-y-1.5">
          <span className="text-sm font-medium text-(--foreground)">
            Last name
          </span>
          <input
            required
            value={lastName}
            onChange={(event) => setLastName(event.target.value)}
            className="w-full rounded-xl border border-(--border) bg-(--background) px-3 py-2.5 text-sm text-(--foreground) outline-none focus:border-burgundy-700"
            placeholder="Last name"
          />
        </label>
      </div>

      <label className="block space-y-1.5">
        <span className="text-sm font-medium text-(--foreground)">
          Email address
        </span>
        <input
          required
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="w-full rounded-xl border border-(--border) bg-(--background) px-3 py-2.5 text-sm text-(--foreground) outline-none focus:border-burgundy-700"
          placeholder="staff@hospital.com"
        />
      </label>

      <label className="block space-y-1.5">
        <span className="text-sm font-medium text-(--foreground)">
          {user ? "New password (optional)" : "Password"}
        </span>
        <input
          type="password"
          required={!user}
          minLength={8}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="w-full rounded-xl border border-(--border) bg-(--background) px-3 py-2.5 text-sm text-(--foreground) outline-none focus:border-burgundy-700"
          placeholder={user ? "Leave blank to keep current password" : "Minimum 8 characters"}
        />
      </label>

      <div>
        <p className="mb-3 text-sm font-medium text-(--foreground)">
          Assign roles
        </p>

        {roles.length === 0 ? (
          <p className="text-sm text-(--muted-foreground)">
            No roles are available.
          </p>
        ) : (
          <div className="grid gap-2 sm:grid-cols-2">
            {roles.map((role) => (
              <label
                key={role.id}
                className="flex cursor-pointer items-center gap-3 rounded-xl border border-(--border) p-3 hover:bg-(--background)"
              >
                <input
                  type="checkbox"
                  checked={selectedRoles.includes(role.id)}
                  onChange={() => toggleRole(role.id)}
                  className="accent-burgundy-700"
                />
                <span className="text-sm text-(--foreground)">
                  {role.name}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-wrap justify-end gap-3 border-t border-(--border) pt-4">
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
          className="rounded-xl bg-burgundy-700 px-5 py-2.5 text-sm font-medium text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? "Saving..." : user ? "Save changes" : "Create account"}
        </button>
      </div>
    </form>
  );
}
