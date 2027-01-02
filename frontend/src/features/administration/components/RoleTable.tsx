
export type AdministrationPermission = {
  id: number;
  name: string;
  codename: string;
  app_label: string;
};

export type AdministrationRoleRecord = {
  id: number;
  name: string;
  permissions: AdministrationPermission[];
};

type RoleTableProps = {
  roles: AdministrationRoleRecord[];
  loading?: boolean;
  onEdit: (role: AdministrationRoleRecord) => void;
  onDelete: (role: AdministrationRoleRecord) => void;
};

export function RoleTable({
  roles,
  loading = false,
  onEdit,
  onDelete,
}: RoleTableProps) {
  if (loading) {
    return (
      <div className="rounded-2xl border border-(--border) bg-(--card) p-10 text-center text-sm text-(--muted-foreground)">
        Loading roles...
      </div>
    );
  }

  if (roles.length === 0) {
    return (
      <div className="rounded-2xl border border-(--border) bg-(--card) p-10 text-center">
        <p className="font-medium text-(--foreground)">No roles found</p>
        <p className="mt-1 text-sm text-(--muted-foreground)">
          Create a role to manage staff permissions.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-(--border) bg-(--card)">
      <div className="overflow-x-auto">
        <table className="w-full min-w-162.5 text-left text-sm">
          <thead className="bg-(--background)">
            <tr className="border-b border-(--border) text-xs uppercase tracking-wide text-(--muted-foreground)">
              <th className="px-5 py-4">Role name</th>
              <th className="px-5 py-4">Permissions</th>
              <th className="px-5 py-4">Permission groups</th>
              <th className="px-5 py-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-(--border)">
            {roles.map((role) => {
              const appLabels = Array.from(
                new Set(role.permissions.map((permission) => permission.app_label)),
              );

              return (
                <tr key={role.id} className="hover:bg-(--background)/60">
                  <td className="px-5 py-4 font-medium text-(--foreground)">
                    {role.name}
                  </td>

                  <td className="px-5 py-4 text-(--foreground)">
                    {role.permissions.length}
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex flex-wrap gap-1">
                      {appLabels.length ? (
                        appLabels.map((label) => (
                          <span
                            key={label}
                            className="rounded-full bg-sage-500/15 px-2.5 py-1 text-xs text-(--foreground)"
                          >
                            {label}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-(--muted-foreground)">
                          No permissions
                        </span>
                      )}
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => onEdit(role)}
                        className="rounded-lg border border-(--border) px-3 py-1.5 text-xs font-medium text-(--foreground) hover:bg-(--background)"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => onDelete(role)}
                        className="rounded-lg border border-red-500/30 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-500/10 dark:text-red-400"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
