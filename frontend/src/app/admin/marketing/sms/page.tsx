import { AdminLayout } from "@/features/admin/layouts/AdminLayout";
import { SmsMarketingPage } from "@/features/admin/pages/marketing/SmsMarketingPage";

export default function AdminSmsMarketingPage() {
  return (
    <AdminLayout currentPath="/admin/marketing/sms-marketing">
      <SmsMarketingPage />
    </AdminLayout>
  );
}
