import { ErrorState } from "@/components/feedback/ErrorState";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/layout/PageHeader";

export default function AuditLogsPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Audit logs"
        description="Review traceable administrative activity."
      />

      <ErrorState
        title="Audit-log API is not available yet"
        message="The current OpenAPI contract does not define an audit-log endpoint. This page intentionally displays no fabricated activity."
      />
    </PageContainer>
  );
}
