import { ErrorState } from "@/components/feedback/ErrorState";

export function UserTable() {
  return <ErrorState title="User data is not connected" message="The current API contract has no user-list endpoint. User rows will appear here after the backend contract is implemented." />;
}
