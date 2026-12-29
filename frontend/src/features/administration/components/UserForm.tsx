import { ErrorState } from "@/components/feedback/ErrorState";

export function UserForm() {
  return <ErrorState title="User form is awaiting its API contract" message="Creating or editing users is disabled until the backend defines supported fields, validation rules and permission checks." />;
}
