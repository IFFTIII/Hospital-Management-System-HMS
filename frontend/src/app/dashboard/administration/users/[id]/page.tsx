import { ErrorState } from "@/components/feedback/ErrorState";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/layout/PageHeader";

export default async function UserDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <PageContainer>
      <PageHeader title="User details" description={`Account reference: ${id}`} />
      <ErrorState
        title="User detail API is not available yet"
        message="The current API contract does not expose a user-detail endpoint. No user record has been requested or fabricated."
      />
    </PageContainer>
  );
}
