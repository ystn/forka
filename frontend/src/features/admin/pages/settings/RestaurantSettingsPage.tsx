import React from "react";
import { AdminLayout } from "../../layouts/AdminLayout";

function RestaurantSettingsPage() {
  return (
    <AdminLayout currentPath="/admin/settings/restaurant">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              Restaurant Settings
            </h2>
            <p className="text-gray-600 mt-1">
              Manage your restaurant information and operating hours
            </p>
          </div>
        </div>

        {/* Restaurant Information */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Restaurant Information
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Restaurant Name
              </label>
              <input
                type="text"
                defaultValue="Majestic Restaurant"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                rows={3}
                defaultValue="Premium fast food restaurant with quality ingredients"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Address
              </label>
              <input
                type="text"
                defaultValue="123 Rue de la République, 75001 Paris"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone
                </label>
                <input
                  type="tel"
                  defaultValue="+33 1 23 45 67 89"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  defaultValue="contact@majestic.com"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Operating Hours */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Operating Hours
          </h3>
          <div className="space-y-3">
            {[
              { day: "Monday", open: "11:00", close: "22:00", closed: false },
              { day: "Tuesday", open: "11:00", close: "22:00", closed: false },
              {
                day: "Wednesday",
                open: "11:00",
                close: "22:00",
                closed: false,
              },
              { day: "Thursday", open: "11:00", close: "22:00", closed: false },
              { day: "Friday", open: "11:00", close: "23:00", closed: false },
              { day: "Saturday", open: "11:00", close: "23:00", closed: false },
              { day: "Sunday", open: "12:00", close: "21:00", closed: false },
            ].map((schedule) => (
              <div key={schedule.day} className="flex items-center gap-4">
                <div className="w-20 text-sm font-medium text-gray-700">
                  {schedule.day}
                </div>
                <div className="flex items-center gap-2 flex-1">
                  <input
                    type="time"
                    defaultValue={schedule.open}
                    disabled={schedule.closed}
                    className="px-2 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
                  />
                  <span className="text-gray-500">to</span>
                  <input
                    type="time"
                    defaultValue={schedule.close}
                    disabled={schedule.closed}
                    className="px-2 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
                  />
                </div>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={schedule.closed}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-600">Closed</span>
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

export default RestaurantSettingsPage;
