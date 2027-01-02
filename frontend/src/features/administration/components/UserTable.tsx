
export type AdministrationRole = {
  id: number;
  name: string;
};

export type AdministrationUser = {
  id: number | string;
  email: string;
  first_name: string;
  last_name: string;
  full_name?: string;
  is_active: boolean;
  is_staff: boolean;
  is_superuser: boolean;
  roles: AdministrationRole[];
  date_joined?: string | null;
  last_login?: string | null;
};

type UserTableProps = {
  users: AdministrationUser[];
  loading?: boolean;
  onEdit: (user: AdministrationUser) => void;
  onDeactivate: (user: AdministrationUser) => void;
  onReactivate: (user: AdministrationUser) => void;
};

function getUserName(user: AdministrationUser) {
  return (
    user.full_name ||
    `${user.first_name} ${user.last_name}`.trim() ||
    user.email
  );
}

function formatDate(value?: string | null) {
  if (!value) return "Never";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString();
}

export function UserTable({
  users,
  loading = false,
  onEdit,
  onDeactivate,
  onReactivate,
}: UserTableProps) {
  if (loading) {
    return (
      <div className="rounded-2xl border border-(--border) bg-(--card) p-10 text-center text-sm text-(--muted-foreground)">
        Loading staff accounts...
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="rounded-2xl border border-(--border) bg-(--card) p-10 text-center">
        <p className="font-medium text-(--foreground)">
          No staff accounts found
        </p>
        <p className="mt-1 text-sm text-(--muted-foreground)">
          Create a staff account or change your search filters.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-(--border) bg-(--card)">
      <div className="overflow-x-auto">
        <table className="w-full min-w-212.5 text-left text-sm">
          <thead className="bg-(--background)">
            <tr className="border-b border-(--border) text-xs uppercase tracking-wide text-(--muted-foreground)">
              <th className="px-5 py-4">Staff member</th>
              <th className="px-5 py-4">Roles</th>
              <th className="px-5 py-4">Account type</th>
              <th className="px-5 py-4">Last login</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-(--border)">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-(--background)/60">
                <td className="px-5 py-4">
                  <p className="font-medium text-(--foreground)">
                    {getUserName(user)}
                  </p>
                  <p className="mt-1 text-xs text-(--muted-foreground)">
                    {user.email}
                  </p>
                </td>

                <td className="px-5 py-4">
                  <div className="flex max-w-56 flex-wrap gap-1">
                    {user.roles?.length ? (
                      user.roles.map((role) => (
                        <span
                          key={role.id}
                          className="rounded-full bg-sage-500/15 px-2.5 py-1 text-xs text-(--foreground)"
                        >
                          {role.name}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-(--muted-foreground)">
                        No roles
                      </span>
                    )}
                  </div>
                </td>

                <td className="px-5 py-4 text-(--foreground)">
                  {user.is_superuser
                    ? "Superuser"
                    : user.is_staff
                      ? "Administrator"
                      : "Standard"}
                </td>

                <td className="px-5 py-4 text-(--muted-foreground)">
                  {formatDate(user.last_login)}
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      user.is_active
                        ? "bg-sage-500/15 text-sage-700 dark:text-sage-400"
                        : "bg-red-500/10 text-red-600 dark:text-red-400"
                    }`}
                  >
                    {user.is_active ? "Active" : "Inactive"}
                  </span>
                </td>

                <td className="px-5 py-4">
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => onEdit(user)}
                      className="rounded-lg border border-(--border) px-3 py-1.5 text-xs font-medium text-(--foreground) hover:bg-(--background)"
                    >
                      Edit
                    </button>

                    {user.is_active ? (
                      <button
                        type="button"
                        onClick={() => onDeactivate(user)}
                        disabled={user.is_superuser}
                        className="rounded-lg border border-red-500/30 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        Deactivate
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onReactivate(user)}
                        className="rounded-lg border border-sage-500/40 px-3 py-1.5 text-xs font-medium text-sage-700 hover:bg-sage-500/10 dark:text-sage-400"
                      >
                        Reactivate
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
