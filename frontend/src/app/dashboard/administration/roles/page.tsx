import { ErrorState } from "@/components/feedback/ErrorState";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/layout/PageHeader";

export default function RolesPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Roles and permissions"
        description="Review role-based access configuration."
      />

      <section aria-label="Role management availability">
        <ErrorState
          title="Role management API is not available yet"
          message="The current OpenAPI contract exposes group and permission names on the authenticated-user response, but it does not define endpoints to list, create, update, or assign roles and permissions."
        />
      </section>
    </PageContainer>
  );
}