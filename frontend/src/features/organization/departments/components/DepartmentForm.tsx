"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { FormField } from "@/components/forms/FormField";
import { FormError } from "@/components/forms/FormError";
import { validateDepartment } from "../schemas/department.schema";
import type { Department, DepartmentInput } from "../types/department.types";

export interface DepartmentFormProps {
  initialValue?: Department;
  onSubmit: (input: DepartmentInput) => Promise<void>;
  onCancel?: () => void;
  loading?: boolean;
  submitLabel?: string;
}

export function DepartmentForm({ initialValue, onSubmit, onCancel, loading = false, submitLabel = "Create department" }: DepartmentFormProps) {
  const [name, setName] = useState(initialValue?.name ?? "");
  const [code, setCode] = useState(initialValue?.code ?? "");
  const [description, setDescription] = useState(initialValue?.description ?? "");
  const [errors, setErrors] = useState<Partial<Record<keyof DepartmentInput, string>>>({});
  const [formError, setFormError] = useState<string | null>(null);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const input = { name: name.trim(), code: code.trim(), description: description.trim() };
    const nextErrors = validateDepartment(input);
    setErrors(nextErrors);
    setFormError(null);
    if (Object.keys(nextErrors).length) return;
    try {
      await onSubmit(input);
    } catch (cause) {
      setFormError(cause instanceof Error ? cause.message : "Unable to save department.");
    }
  };

  return (
    <form onSubmit={submit} className="grid gap-4">
      <FormError message={formError} />
      <FormField label="Department name" htmlFor="department-name" required error={errors.name}>
        <Input id="department-name" value={name} onChange={(event) => setName(event.target.value)} maxLength={150} required />
      </FormField>
      <FormField label="Department code" htmlFor="department-code" required hint="Letters, numbers, hyphens and underscores." error={errors.code}>
        <Input id="department-code" value={code} onChange={(event) => setCode(event.target.value)} maxLength={30} required />
      </FormField>
      <FormField label="Description" htmlFor="department-description">
        <textarea id="department-description" value={description} onChange={(event) => setDescription(event.target.value)} rows={3} className="w-full rounded-xl border border-[var(--hms-border)] bg-[var(--hms-input-bg)] px-3.5 py-3 text-sm text-[var(--hms-text)] outline-none focus:border-[var(--hms-primary)] focus:ring-2 focus:ring-[var(--hms-primary)]/20" />
      </FormField>
      <div className="flex flex-wrap justify-end gap-2">
        {onCancel && <Button variant="outline" onClick={onCancel} disabled={loading}>Cancel</Button>}
        <Button type="submit" loading={loading}>{submitLabel}</Button>
      </div>
    </form>
  );
}
