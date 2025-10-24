import { AdminLayout } from "@/features/admin/layouts/AdminLayout";
import { EmailMarketingPage } from "@/features/admin/pages/marketing/EmailMarketingPage";

export default function AdminEmailMarketingPage() {
  return (
    <AdminLayout currentPath="/admin/marketing/email-marketing">
      <EmailMarketingPage />
    </AdminLayout>
  );
}
