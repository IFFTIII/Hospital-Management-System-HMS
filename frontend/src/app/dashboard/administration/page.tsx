
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/layout/PageHeader";
import { AdministrationOverview } from "@/features/administration/components/AdministrationOverview";

export default function AdministrationPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="HMS workspace"
        title="Administration"
        description="Manage users, roles, permissions, and administrative activity. Availability depends on the backend API contracts currently implemented."
      />

      <AdministrationOverview />
    </PageContainer>
  );
}
