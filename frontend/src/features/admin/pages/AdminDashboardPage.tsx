"use client";

import React from "react";
import { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { AdminLayout } from "../layouts/AdminLayout";
import { DataTable } from "../components/DataTable";

type Order = {
  id: string;
  customer: string;
  amount: string;
  status: "completed" | "preparing" | "pending";
  date: string;
};

const recentOrdersData: Order[] = [
  {
    id: "#ORD-001",
    customer: "John Doe",
    amount: "€24.50",
    status: "completed",
    date: "Oct 8, 2025",
  },
  {
    id: "#ORD-002",
    customer: "Jane Smith",
    amount: "€18.75",
    status: "preparing",
    date: "Oct 8, 2025",
  },
  {
    id: "#ORD-003",
    customer: "Mike Johnson",
    amount: "€32.00",
    status: "pending",
    date: "Oct 8, 2025",
  },
];

const recentOrdersColumns: ColumnDef<Order>[] = [
  {
    accessorKey: "id",
    header: "Order ID",
    cell: ({ row }) => (
      <div className="font-medium text-blue-600">{row.getValue("id")}</div>
    ),
  },
  {
    accessorKey: "customer",
    header: "Customer",
  },
  {
    accessorKey: "amount",
    header: "Amount",
    cell: ({ row }) => (
      <div className="font-semibold">{row.getValue("amount")}</div>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      return (
        <Badge
          variant={
            status === "completed"
              ? "default"
              : status === "preparing"
              ? "secondary"
              : "outline"
          }
          className={
            status === "completed"
              ? "bg-green-100 text-green-800 hover:bg-green-100"
              : status === "preparing"
              ? "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
              : "bg-blue-100 text-blue-800 hover:bg-blue-100"
          }
        >
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </Badge>
      );
    },
  },
  {
    accessorKey: "date",
    header: "Date",
  },
];

export function AdminDashboardPage() {
  return (
    <AdminLayout currentPath="/admin/orders">
      <div className="space-y-6">
        {/* Dashboard Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-sm font-medium text-gray-700">Total Orders</h3>
            <p className="text-3xl font-bold text-gray-900 mt-2">1,234</p>
            <p className="text-sm text-green-600 mt-1">+12% from last month</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-sm font-medium text-gray-700">Revenue</h3>
            <p className="text-3xl font-bold text-gray-900 mt-2">€45,678</p>
            <p className="text-sm text-green-600 mt-1">+8% from last month</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-sm font-medium text-gray-700">
              Active Products
            </h3>
            <p className="text-3xl font-bold text-gray-900 mt-2">87</p>
            <p className="text-sm text-gray-600 mt-1">5 categories</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-sm font-medium text-gray-700">Customers</h3>
            <p className="text-3xl font-bold text-gray-900 mt-2">2,345</p>
            <p className="text-sm text-green-600 mt-1">+5% from last month</p>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              Recent Orders
            </h2>
          </div>
          <div className="p-6">
            <DataTable
              columns={recentOrdersColumns}
              data={recentOrdersData}
              searchKey="customer"
              searchPlaceholder="Search orders..."
            />
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
