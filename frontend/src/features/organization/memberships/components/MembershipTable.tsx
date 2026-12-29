"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/feedback/EmptyState";
import { FormError } from "@/components/forms/FormError";
import { Table } from "@/components/ui/Table";
import { deactivateMembership } from "../services/membership.service";
import type { DepartmentMembership } from "../types/membership.types";

export interface MembershipTableProps {
  memberships: readonly DepartmentMembership[];
  onChanged: () => void | Promise<void>;
}

export function MembershipTable({ memberships, onChanged }: MembershipTableProps) {
  const [busyId, setBusyId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const deactivate = async (membership: DepartmentMembership) => {
    if (!window.confirm(`Deactivate ${membership.user_email} in ${membership.department_name}?`)) return;
    setBusyId(membership.id);
    setError(null);
    try {
      await deactivateMembership(membership.id);
      await onChanged();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to deactivate membership.");
    } finally {
      setBusyId(null);
    }
  };

  if (!memberships.length) return <EmptyState title="No memberships found" description="There are no memberships assigned to this department." />;
  return (
    <div className="grid gap-3">
      <FormError message={error} />
      <Table
        caption="Department memberships"
        rows={memberships}
        getRowKey={(membership) => membership.id}
        columns={[
          { key: "user", header: "User", render: (membership) => <div><p className="font-medium">{membership.user_email}</p><p className="text-xs text-[var(--hms-text-muted)]">User ID: {membership.user_id}</p></div> },
          { key: "primary", header: "Primary", render: (membership) => membership.is_primary ? <Badge variant="info">Primary</Badge> : "—" },
          { key: "status", header: "Status", render: (membership) => <Badge variant={membership.is_active ? "success" : "default"}>{membership.is_active ? "Active" : "Inactive"}</Badge> },
          { key: "assigned", header: "Assigned", render: (membership) => new Date(membership.assigned_at).toLocaleDateString() },
          { key: "action", header: "Action", render: (membership) => <Button size="sm" variant="outline" disabled={!membership.is_active || busyId === membership.id} loading={busyId === membership.id} onClick={() => void deactivate(membership)}>Deactivate</Button> },
        ]}
      />
    </div>
  );
}
