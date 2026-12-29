import { ErrorState } from "@/components/feedback/ErrorState";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/layout/PageHeader";

export default function UsersPage() {
  return (
    <PageContainer>
      <PageHeader
        title="User management"
        description="Manage staff and user accounts."
      />

      <section aria-label="User management availability">
        <ErrorState
          title="User management API is not available yet"
          message="The current OpenAPI contract does not define user list, detail, create, update, or deactivate endpoints. This page will become functional when those endpoints are added."
        />
      </section>
    </PageContainer>
  );
}
