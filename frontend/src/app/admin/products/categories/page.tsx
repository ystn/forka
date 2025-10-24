import { AdminLayout } from "@/features/admin/layouts/AdminLayout";

export default function AdminProductsCategoriesPage() {
  return (
    <AdminLayout currentPath="/admin/products/categories">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              Product Categories
            </h2>
            <p className="text-gray-600 mt-1">Manage your product categories</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <p className="text-gray-600">
            Categories management interface coming soon...
          </p>
        </div>
      </div>
    </AdminLayout>
  );
}
