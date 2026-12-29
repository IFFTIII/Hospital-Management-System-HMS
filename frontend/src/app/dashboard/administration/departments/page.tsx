"use client";

import { useCallback, useEffect, useState } from "react";

import { FormError } from "@/components/forms/FormError";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";

import { DepartmentForm } from "@/features/organization/departments/components/DepartmentForm";
import { DepartmentTable } from "@/features/organization/departments/components/DepartmentTable";
import {
  createDepartment,
  deleteDepartment,
  listDepartments,
} from "@/features/organization/departments/services/department.service";
import type {
  Department,
  DepartmentInput,
} from "@/features/organization/departments/types/department.types";

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadDepartments = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await listDepartments();
      setDepartments(data);
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Unable to load departments.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadDepartments();
  }, [loadDepartments]);

  const handleCreate = async (input: DepartmentInput) => {
    setSaving(true);
    setError(null);

    try {
      await createDepartment(input);
      setFormOpen(false);
      await loadDepartments();
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Unable to create department.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (department: Department) => {
    const confirmed = window.confirm(
      `Delete department "${department.name}"? This action cannot be undone.`,
    );

    if (!confirmed) {
      return;
    }

    setError(null);

    try {
      await deleteDepartment(department.id);
      await loadDepartments();
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Unable to delete department.",
      );
    }
  };

  return (
    <PageContainer>
      <PageHeader
        title="Departments"
        description="Create and maintain hospital departments."
        actions={
          <Button
            onClick={() => setFormOpen(true)}
            disabled={formOpen || saving}
          >
            Add department
          </Button>
        }
      />

      <FormError message={error} />

      {formOpen && (
        <section
          aria-labelledby="create-department-heading"
          className="mb-5 rounded-2xl border (--hms-border) bg-(--hms-surface) p-5"
        >
          <h2
            id="create-department-heading"
            className="mb-4 font-semibold text-(--hms-text)"
          >
            Create department
          </h2>

          <DepartmentForm
            onSubmit={handleCreate}
            onCancel={() => setFormOpen(false)}
            loading={saving}
          />
        </section>
      )}

      {loading ? (
        <div
          className="flex justify-center py-12"
          role="status"
          aria-live="polite"
        >
          <Spinner label="Loading departments" />
        </div>
      ) : (
        <DepartmentTable
          departments={departments}
          onDelete={handleDelete}
        />
      )}
    </PageContainer>
  );
}
