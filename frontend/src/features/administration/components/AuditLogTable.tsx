import { ErrorState } from "@/components/feedback/ErrorState";

export function AuditLogTable() {
  return <ErrorState title="Audit data is not connected" message="The current API contract does not provide an audit-log endpoint." />;
}
