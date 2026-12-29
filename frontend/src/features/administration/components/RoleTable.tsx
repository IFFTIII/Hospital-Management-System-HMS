import { ErrorState } from "@/components/feedback/ErrorState";

export function RoleTable() {
  return <ErrorState title="Role data is not connected" message="The current API contract does not provide role-management endpoints." />;
}
