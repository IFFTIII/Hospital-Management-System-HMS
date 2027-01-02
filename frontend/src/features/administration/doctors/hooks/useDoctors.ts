
"use client";

import { useCallback, useEffect, useState } from "react";

import { doctorManagementService } from "../services/doctorManagementService";
import type {
  Doctor,
  CreateDoctorPayload,
} from "../types/doctor-management.types";

export function useDoctors() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDoctors = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const result = await doctorManagementService.list();
      setDoctors(result);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load doctors."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchDoctors();
  }, [fetchDoctors]);

  const createDoctor = async (payload: CreateDoctorPayload) => {
    try {
      setSaving(true);
      setError(null);

      const doctor = await doctorManagementService.create(payload);

      setDoctors((previous) => [doctor, ...previous]);

      return doctor;
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Unable to register doctor.";

      setError(message);
      throw err;
    } finally {
      setSaving(false);
    }
  };

  const updateDoctorStatus = async (
    id: string,
    isActive: boolean
  ) => {
    try {
      setError(null);

      const updated = await doctorManagementService.updateStatus(
        id,
        { is_active: isActive }
      );

      setDoctors((previous) =>
        previous.map((doctor) =>
          doctor.id === id ? updated : doctor
        )
      );

      return updated;
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Unable to update doctor status.";

      setError(message);
      throw err;
    }
  };

  return {
    doctors,
    loading,
    saving,
    error,
    fetchDoctors,
    createDoctor,
    updateDoctorStatus,
  };
}
