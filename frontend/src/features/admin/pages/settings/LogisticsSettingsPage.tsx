import React from "react";
import { AdminLayout } from "../../layouts/AdminLayout";
import { Button } from "@/components/ui/button";
import { Clock, MapPin, Package, Plus, Settings, Truck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

function LogisticsSettingsPage() {
  return (
    <AdminLayout currentPath="/admin/settings/logistics">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              Logistics Settings
            </h2>
            <p className="text-gray-600 mt-1">
              Configure delivery options, zones, and fulfillment settings
            </p>
          </div>
        </div>

        {/* Delivery Methods */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Delivery Methods
            </h3>
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add Method
            </Button>
          </div>

          <div className="space-y-4">
            {[
              {
                name: "Home Delivery",
                description: "Direct delivery to customer address",
                enabled: true,
                minOrder: "15.00",
                fee: "2.50",
                estimatedTime: "30-45 min",
                icon: Truck,
              },
              {
                name: "Pickup",
                description: "Customer pickup at restaurant",
                enabled: true,
                minOrder: "0.00",
                fee: "0.00",
                estimatedTime: "15-20 min",
                icon: Package,
              },
              {
                name: "Express Delivery",
                description: "Faster delivery with premium fee",
                enabled: true,
                minOrder: "25.00",
                fee: "4.99",
                estimatedTime: "15-25 min",
                icon: Clock,
              },
            ].map((method) => (
              <div
                key={method.name}
                className="border border-gray-200 rounded-lg p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <method.icon className="h-5 w-5 text-gray-600" />
                    <div>
                      <span className="font-medium text-gray-900">
                        {method.name}
                      </span>
                      <p className="text-sm text-gray-600">
                        {method.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={method.enabled ? "default" : "secondary"}>
                      {method.enabled ? "Active" : "Inactive"}
                    </Badge>
                    <Button variant="ghost" size="sm">
                      <Settings className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 mt-3 text-sm">
                  <div>
                    <span className="text-gray-500">Min Order:</span>
                    <span className="ml-1 font-medium">€{method.minOrder}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Fee:</span>
                    <span className="ml-1 font-medium">€{method.fee}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Time:</span>
                    <span className="ml-1 font-medium">
                      {method.estimatedTime}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery Zones */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Delivery Zones
            </h3>
            <Button className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Add Zone
            </Button>
          </div>

          <div className="space-y-3">
            {[
              {
                name: "Zone 1 - City Center",
                radius: "3 km",
                fee: "2.50",
                minOrder: "15.00",
                estimatedTime: "20-30 min",
                active: true,
              },
              {
                name: "Zone 2 - Suburbs",
                radius: "5 km",
                fee: "3.50",
                minOrder: "20.00",
                estimatedTime: "30-45 min",
                active: true,
              },
              {
                name: "Zone 3 - Extended Area",
                radius: "8 km",
                fee: "5.00",
                minOrder: "25.00",
                estimatedTime: "45-60 min",
                active: false,
              },
            ].map((zone) => (
              <div
                key={zone.name}
                className="border border-gray-200 rounded-lg p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-gray-600" />
                    <span className="font-medium text-gray-900">
                      {zone.name}
                    </span>
                  </div>
                  <Badge variant={zone.active ? "default" : "secondary"}>
                    {zone.active ? "Active" : "Inactive"}
                  </Badge>
                </div>
                <div className="grid grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Radius:</span>
                    <span className="ml-1 font-medium">{zone.radius}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Fee:</span>
                    <span className="ml-1 font-medium">€{zone.fee}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Min Order:</span>
                    <span className="ml-1 font-medium">€{zone.minOrder}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Time:</span>
                    <span className="ml-1 font-medium">
                      {zone.estimatedTime}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fulfillment Settings */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Fulfillment Settings
          </h3>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preparation Time (minutes)
                </label>
                <input
                  type="number"
                  defaultValue="15"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Maximum Orders per Hour
                </label>
                <input
                  type="number"
                  defaultValue="20"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Auto-Accept Orders
                </label>
                <p className="text-sm text-gray-500">
                  Automatically accept orders during business hours
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  defaultChecked
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Order Scheduling
                </label>
                <p className="text-sm text-gray-500">
                  Allow customers to schedule orders for later
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  defaultChecked
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
          </div>
        </div>

        {/* Delivery Partners */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Delivery Partners
            </h3>
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add Partner
            </Button>
          </div>

          <div className="space-y-3">
            {[
              {
                name: "Internal Delivery Team",
                type: "In-house",
                status: "active",
                coverage: "All zones",
                commission: "0%",
              },
              {
                name: "Uber Eats",
                type: "Third-party",
                status: "active",
                coverage: "Zone 1, 2",
                commission: "15%",
              },
              {
                name: "Deliveroo",
                type: "Third-party",
                status: "inactive",
                coverage: "Zone 1",
                commission: "18%",
              },
            ].map((partner) => (
              <div
                key={partner.name}
                className="border border-gray-200 rounded-lg p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <Truck className="h-4 w-4 text-gray-600" />
                    <div>
                      <span className="font-medium text-gray-900">
                        {partner.name}
                      </span>
                      <span className="ml-2 text-sm text-gray-500">
                        ({partner.type})
                      </span>
                    </div>
                  </div>
                  <Badge
                    variant={
                      partner.status === "active" ? "default" : "secondary"
                    }
                  >
                    {partner.status}
                  </Badge>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Coverage:</span>
                    <span className="ml-1 font-medium">{partner.coverage}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Commission:</span>
                    <span className="ml-1 font-medium">
                      {partner.commission}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Inventory Management */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Inventory Management
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Low Stock Alerts
                </label>
                <p className="text-sm text-gray-500">
                  Get notified when items are running low
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  defaultChecked
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Auto-disable Out of Stock
                </label>
                <p className="text-sm text-gray-500">
                  Automatically disable items when out of stock
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  defaultChecked
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Low Stock Threshold
              </label>
              <input
                type="number"
                defaultValue="5"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Number of items"
              />
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

export default LogisticsSettingsPage;
