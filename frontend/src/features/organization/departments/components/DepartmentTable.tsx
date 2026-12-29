"use client";

import Link from "next/link";
import { EmptyState } from "@/components/feedback/EmptyState";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Table } from "@/components/ui/Table";
import type { Department } from "../types/department.types";

export interface DepartmentTableProps {
  departments: readonly Department[];
  onDelete: (department: Department) => void;
}

export function DepartmentTable({ departments, onDelete }: DepartmentTableProps) {
  if (!departments.length) return <EmptyState title="No departments yet" description="Create the first hospital department to get started." />;
  return (
    <Table
      caption="Hospital departments"
      rows={departments}
      getRowKey={(department) => department.id}
      columns={[
        { key: "name", header: "Department", render: (department) => <div><Link href={`/dashboard/administration/departments/${department.id}`} className="font-medium text-[var(--hms-primary)] hover:underline">{department.name}</Link><p className="text-xs text-[var(--hms-text-muted)]">{department.description || "No description"}</p></div> },
        { key: "code", header: "Code", render: (department) => department.code },
        { key: "status", header: "Status", render: (department) => <Badge variant={department.is_active ? "success" : "default"}>{department.is_active ? "Active" : "Inactive"}</Badge> },
        { key: "actions", header: "Actions", render: (department) => <div className="flex gap-2"><Link className="text-sm font-medium text-[var(--hms-primary)] hover:underline" href={`/dashboard/administration/departments/${department.id}`}>View / edit</Link><Button size="sm" variant="danger" onClick={() => onDelete(department)}>Delete</Button></div> },
      ]}
    />
  );
}
