"use client";

import React from "react";
import { AdminLayout } from "../../layouts/AdminLayout";
import { Button } from "@/components/ui/button";
import { Edit, Shield, Trash2, UserPlus } from "lucide-react";
import { DataTable } from "../../components/DataTable";
import { Badge } from "@/components/ui/badge";

const columns = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "role",
    header: "Role",
    cell: ({ row }: any) => {
      const role = row.getValue("role") as string;
      const roleColors: { [key: string]: string } = {
        owner: "bg-purple-100 text-purple-800",
        admin: "bg-blue-100 text-blue-800",
        manager: "bg-green-100 text-green-800",
        employee: "bg-gray-100 text-gray-800",
      };
      return (
        <Badge className={roleColors[role] || "bg-gray-100 text-gray-800"}>
          {role}
        </Badge>
      );
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }: any) => {
      const status = row.getValue("status") as string;
      return (
        <Badge variant={status === "active" ? "default" : "secondary"}>
          {status}
        </Badge>
      );
    },
  },
  {
    accessorKey: "lastLogin",
    header: "Last Login",
  },
  {
    id: "actions",
    cell: ({ row }: any) => {
      return (
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm">
            <Edit className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <Shield className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-red-600 hover:text-red-700"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      );
    },
  },
];

const userData = [
  {
    id: "1",
    name: "Jean Dupont",
    email: "jean.dupont@majestic.com",
    role: "owner",
    status: "active",
    lastLogin: "2024-01-15 10:30",
  },
  {
    id: "2",
    name: "Marie Martin",
    email: "marie.martin@majestic.com",
    role: "admin",
    status: "active",
    lastLogin: "2024-01-15 08:45",
  },
  {
    id: "3",
    name: "Pierre Bernard",
    email: "pierre.bernard@majestic.com",
    role: "manager",
    status: "active",
    lastLogin: "2024-01-14 16:20",
  },
  {
    id: "4",
    name: "Sophie Leroy",
    email: "sophie.leroy@majestic.com",
    role: "employee",
    status: "active",
    lastLogin: "2024-01-15 07:15",
  },
  {
    id: "5",
    name: "Lucas Moreau",
    email: "lucas.moreau@majestic.com",
    role: "employee",
    status: "inactive",
    lastLogin: "2024-01-10 12:00",
  },
];

function UsersSettingsPage() {
  return (
    <AdminLayout currentPath="/admin/settings/users">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              User Management
            </h2>
            <p className="text-gray-600 mt-1">
              Manage user accounts, roles, and permissions
            </p>
          </div>
          <Button className="flex items-center gap-2">
            <UserPlus className="h-4 w-4" />
            Add User
          </Button>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">
              Team Members
            </h3>
            <p className="text-gray-600 mt-1">
              Manage access and permissions for your team
            </p>
          </div>
          <div className="p-6">
            <DataTable columns={columns} data={userData} />
          </div>
        </div>

        {/* Role Permissions */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Role Permissions
          </h3>
          <div className="space-y-4">
            {[
              {
                role: "Owner",
                description: "Full access to all features and settings",
                permissions: ["All permissions"],
                color: "bg-purple-100 text-purple-800",
              },
              {
                role: "Admin",
                description: "Manage orders, products, and basic settings",
                permissions: [
                  "Orders",
                  "Products",
                  "Customers",
                  "Reports",
                  "Basic Settings",
                ],
                color: "bg-blue-100 text-blue-800",
              },
              {
                role: "Manager",
                description: "Manage daily operations and staff",
                permissions: [
                  "Orders",
                  "Products",
                  "Staff Management",
                  "Reports",
                ],
                color: "bg-green-100 text-green-800",
              },
              {
                role: "Employee",
                description: "Handle orders and customer service",
                permissions: ["Orders", "Customer Service"],
                color: "bg-gray-100 text-gray-800",
              },
            ].map((roleInfo) => (
              <div
                key={roleInfo.role}
                className="border border-gray-200 rounded-lg p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <Badge className={roleInfo.color}>{roleInfo.role}</Badge>
                    <span className="text-sm text-gray-600">
                      {roleInfo.description}
                    </span>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Edit className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {roleInfo.permissions.map((permission) => (
                    <span
                      key={permission}
                      className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md"
                    >
                      {permission}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Security Settings */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Security Settings
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Two-Factor Authentication
                </label>
                <p className="text-sm text-gray-500">
                  Require 2FA for all admin accounts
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
                  Password Requirements
                </label>
                <p className="text-sm text-gray-500">
                  Enforce strong password policies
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
                  Session Timeout
                </label>
                <p className="text-sm text-gray-500">
                  Auto-logout after inactivity
                </p>
              </div>
              <select className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm">
                <option value="30">30 minutes</option>
                <option value="60">1 hour</option>
                <option value="120">2 hours</option>
                <option value="240">4 hours</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

export default UsersSettingsPage;
