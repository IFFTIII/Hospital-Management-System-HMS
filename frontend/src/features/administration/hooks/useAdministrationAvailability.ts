
"use client";

import { useCallback, useEffect, useState } from "react";

import { apiRequest } from "../../../lib/api/api-client";

import {
  administrationApiPaths,
  createInitialAdministrationStatus,
} from "../schemas/administration.schema";

import type {
  AdministrationAvailabilityResult,
  AdministrationEndpointMessages,
  AdministrationEndpointStatus,
  AdministrationEndpointStatuses,
  AdministrationFeatureAvailability,
  FeatureAvailabilityStatus,
} from "../types/administration.types";

type AdministrationEndpointKey =
  keyof AdministrationEndpointStatuses;

interface EndpointCheckResult {
  status: AdministrationEndpointStatus;
  message?: string;
}

/**
 * Extract an HTTP status code from ApiError or another thrown error.
 */
function getHttpStatus(error: unknown): number | undefined {
  if (
    typeof error === "object" &&
    error !== null &&
    "status" in error
  ) {
    const status = (error as { status?: unknown }).status;

    if (typeof status === "number") {
      return status;
    }
  }

  return undefined;
}

/**
 * Check one administration endpoint.
 *
 * GET requests are used because they do not modify backend data.
 */
async function checkEndpoint(
  path: string,
): Promise<EndpointCheckResult> {
  try {
    await apiRequest<unknown>(path, {
      method: "GET",
    });

    return {
      status: "available",
      message: "Backend endpoint is responding.",
    };
  } catch (error: unknown) {
    const statusCode = getHttpStatus(error);

    if (statusCode === 404) {
      return {
        status: "missing",
        message: "Backend endpoint was not found (404).",
      };
    }

    if (statusCode === 401) {
      return {
        status: "unauthorized",
        message: "Authentication is required (401).",
      };
    }

    if (statusCode === 403) {
      return {
        status: "unauthorized",
        message: "Your account does not have permission to access this endpoint (403).",
      };
    }

    if (statusCode === 405) {
      return {
        status: "partial",
        message: "The endpoint exists but does not support the GET method (405).",
      };
    }

    if (statusCode !== undefined && statusCode >= 500) {
      return {
        status: "error",
        message: `Backend server error (${statusCode}).`,
      };
    }

    if (statusCode !== undefined) {
      return {
        status: "error",
        message: `API request failed (${statusCode}).`,
      };
    }

    return {
      status: "error",
      message:
        error instanceof Error
          ? error.message
          : "Unable to connect to the backend server.",
    };
  }
}

/**
 * Convert detailed endpoint status into the existing
 * dashboard availability status.
 */
function toFeatureAvailability(
  status: AdministrationEndpointStatus,
): FeatureAvailabilityStatus {
  if (status === "available") {
    return "available";
  }

  if (status === "checking") {
    return "unavailable";
  }

  return "unavailable";
}

/**
 * Administration backend availability hook.
 *
 * Checks actual Django endpoints instead of relying on
 * hardcoded availability values.
 */
export function useAdministrationAvailability(): AdministrationAvailabilityResult {
  const [contractStatus, setContractStatus] =
    useState<AdministrationEndpointStatuses>(
      createInitialAdministrationStatus(),
    );

  const [messages, setMessages] =
    useState<AdministrationEndpointMessages>({});

  const [isChecking, setIsChecking] = useState(true);

  const refresh = useCallback(async (): Promise<void> => {
    setIsChecking(true);

    setContractStatus({
      users: "checking",
      roles: "checking",
      permissions: "checking",
      auditLogs: "checking",
    });

    setMessages({});

    const endpoints: Record<AdministrationEndpointKey, string> = {
      users: administrationApiPaths.users.list,
      roles: administrationApiPaths.roles.list,
      permissions: administrationApiPaths.permissions.list,
      auditLogs: administrationApiPaths.auditLogs.list,
    };

    const keys = Object.keys(
      endpoints,
    ) as AdministrationEndpointKey[];

    const results = await Promise.all(
      keys.map(async (key) => {
        const result = await checkEndpoint(endpoints[key]);

        return {
          key,
          ...result,
        };
      }),
    );

    const nextStatus: AdministrationEndpointStatuses = {
      users: "error",
      roles: "error",
      permissions: "error",
      auditLogs: "error",
    };

    const nextMessages: AdministrationEndpointMessages = {};

    results.forEach((result) => {
      nextStatus[result.key] = result.status;

      if (result.message) {
        nextMessages[result.key] = result.message;
      }
    });

    setContractStatus(nextStatus);
    setMessages(nextMessages);
    setIsChecking(false);
  }, []);

  useEffect(() => {
    let mounted = true;

    const runCheck = async () => {
      await refresh();

      if (!mounted) {
        return;
      }
    };

    void runCheck();

    return () => {
      mounted = false;
    };
  }, [refresh]);

  const availability: AdministrationFeatureAvailability = {
    users: toFeatureAvailability(contractStatus.users),
    roles: toFeatureAvailability(contractStatus.roles),
    permissions: toFeatureAvailability(contractStatus.permissions),
    auditLogs: toFeatureAvailability(contractStatus.auditLogs),
  };

  const statuses = Object.values(availability);

  const availableCount = statuses.filter(
    (status) => status === "available",
  ).length;

  const unavailableCount = statuses.filter(
    (status) => status === "unavailable",
  ).length;

  const totalCount = statuses.length;

  const anyAvailable = availableCount > 0;

  const allAvailable =
    availableCount === totalCount && !isChecking;

  const overallStatus: FeatureAvailabilityStatus = isChecking
    ? "unavailable"
    : allAvailable
      ? "available"
      : anyAvailable
        ? "partial"
        : "unavailable";

  return {
    ...availability,

    availability,
    contractStatus,
    messages,

    overallStatus,
    allAvailable,
    anyAvailable,
    isChecking,

    availableCount,
    unavailableCount,
    totalCount,

    refresh,
  };
}
