"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

import { FormError } from "@/components/forms/FormError";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/layout/PageHeader";
import { Spinner } from "@/components/ui/Spinner";

import { DepartmentForm } from "@/features/organization/departments/components/DepartmentForm";
import {
  getDepartment,
  updateDepartment,
} from "@/features/organization/departments/services/department.service";
import type {
  Department,
  DepartmentInput,
} from "@/features/organization/departments/types/department.types";

import { MembershipTable } from "@/features/organization/memberships/components/MembershipTable";
import { listMemberships } from "@/features/organization/memberships/services/membership.service";
import type { DepartmentMembership } from "@/features/organization/memberships/types/membership.types";

export default function DepartmentDetailPage() {
  const params = useParams<{ id: string }>();
  const departmentId = Number(params.id);

  const [department, setDepartment] = useState<Department | null>(null);
  const [memberships, setMemberships] = useState<DepartmentMembership[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadDepartment = useCallback(async () => {
    if (!Number.isInteger(departmentId) || departmentId <= 0) {
      setDepartment(null);
      setMemberships([]);
      setError("Invalid department ID.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    setDepartment(null);
    setMemberships([]);

    try {
      const [departmentResult, membershipResult] = await Promise.all([
        getDepartment(departmentId),
        listMemberships(),
      ]);

      setDepartment(departmentResult);
      setMemberships(
        membershipResult.filter(
          (membership) => membership.department_id === departmentId,
        ),
      );
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Unable to load department.",
      );
    } finally {
      setLoading(false);
    }
  }, [departmentId]);

  useEffect(() => {
    void loadDepartment();
  }, [loadDepartment]);

  const handleUpdate = async (input: DepartmentInput) => {
    setSaving(true);
    setError(null);

    try {
      const updatedDepartment = await updateDepartment(
        departmentId,
        input,
      );

      setDepartment(updatedDepartment);
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Unable to update department.",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <PageContainer>
      <nav aria-label="Breadcrumb" className="mb-4">
        <Link
          className="text-sm ext-(--hms-primary) hover:underline"
          href="/dashboard/administration/departments"
        >
          ← Departments
        </Link>
      </nav>

      <PageHeader
        title={department?.name ?? "Department details"}
        description="Department information and assigned memberships."
      />

      <FormError message={error} />

      {loading ? (
        <div
          className="flex justify-center py-12"
          role="status"
          aria-live="polite"
        >
          <Spinner label="Loading department" />
        </div>
      ) : department ? (
        <div className="grid gap-6">
          <section
            aria-labelledby="department-information-heading"
            className="rounded-2xl border order-(--hms-border) bg-(--hms-surface) p-5"
          >
            <h2
              id="department-information-heading"
              className="mb-4 font-semibold text-(--hms-text)"
            >
              Department information
            </h2>

            <DepartmentForm
              initialValue={department}
              onSubmit={handleUpdate}
              loading={saving}
              submitLabel="Save changes"
            />
          </section>

          <section
            aria-labelledby="department-memberships-heading"
            className="grid gap-3"
          >
            <h2
              id="department-memberships-heading"
              className="text-lg font-semibold text-(--hms-text)"
            >
              Memberships
            </h2>

            <MembershipTable
              memberships={memberships}
              onChanged={loadDepartment}
            />
          </section>
        </div>
      ) : (
        !error && (
          <p className="py-8 text-sm text-(--hms-muted)">
            Department information is unavailable.
          </p>
        )
      )}
    </PageContainer>
  );
}
