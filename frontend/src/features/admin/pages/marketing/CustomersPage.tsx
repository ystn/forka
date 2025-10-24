"use client";

import React from "react";
import { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AdminLayout } from "../../layouts/AdminLayout";
import { DataTable } from "../../components/DataTable";
import {
  Plus,
  Mail,
  MessageSquare,
  UserCheck,
  MoreHorizontal,
  Search,
} from "lucide-react";

type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  orders: number;
  totalSpent: string;
  lastOrder: string;
  status: "loyalty" | "active" | "inactive" | "vip";
};

const customersData: Customer[] = [
  {
    id: "1001",
    name: "John Doe",
    email: "john.doe@email.com",
    phone: "+33 1 23 45 67 89",
    orders: 24,
    totalSpent: "€456.75",
    lastOrder: "Oct 8, 2025",
    status: "loyalty",
  },
  {
    id: "1002",
    name: "Jane Smith",
    email: "jane.smith@email.com",
    phone: "+33 1 98 76 54 32",
    orders: 8,
    totalSpent: "€189.25",
    lastOrder: "Oct 7, 2025",
    status: "active",
  },
  {
    id: "1003",
    name: "Mike Johnson",
    email: "mike.johnson@email.com",
    phone: "+33 1 11 22 33 44",
    orders: 45,
    totalSpent: "€1,234.50",
    lastOrder: "Oct 6, 2025",
    status: "vip",
  },
  {
    id: "1004",
    name: "Sarah Wilson",
    email: "sarah.wilson@email.com",
    phone: "+33 1 55 66 77 88",
    orders: 3,
    totalSpent: "€67.80",
    lastOrder: "Sep 28, 2025",
    status: "inactive",
  },
];

const customersColumns: ColumnDef<Customer>[] = [
  {
    accessorKey: "name",
    header: "Customer",
    cell: ({ row }) => {
      const customer = row.original;
      const initials = customer.name
        .split(" ")
        .map((n) => n[0])
        .join("");
      return (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-medium">{initials}</span>
          </div>
          <div>
            <p className="font-medium text-gray-900">{customer.name}</p>
            <p className="text-sm text-gray-600">ID: {customer.id}</p>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "email",
    header: "Contact",
    cell: ({ row }) => {
      const customer = row.original;
      return (
        <div>
          <p className="text-sm text-gray-900">{customer.email}</p>
          <p className="text-sm text-gray-600">{customer.phone}</p>
        </div>
      );
    },
  },
  {
    accessorKey: "orders",
    header: "Orders",
    cell: ({ row }) => (
      <span className="font-semibold">{row.getValue("orders")}</span>
    ),
  },
  {
    accessorKey: "totalSpent",
    header: "Total Spent",
    cell: ({ row }) => (
      <span className="font-semibold text-green-600">
        {row.getValue("totalSpent")}
      </span>
    ),
  },
  {
    accessorKey: "lastOrder",
    header: "Last Order",
    cell: ({ row }) => (
      <span className="text-sm text-gray-600">{row.getValue("lastOrder")}</span>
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
            status === "vip"
              ? "default"
              : status === "loyalty"
              ? "secondary"
              : status === "active"
              ? "default"
              : "outline"
          }
          className={
            status === "vip"
              ? "bg-purple-100 text-purple-800"
              : status === "loyalty"
              ? "bg-yellow-100 text-yellow-800"
              : status === "active"
              ? "bg-green-100 text-green-800"
              : "bg-gray-100 text-gray-800"
          }
        >
          <div className="flex items-center gap-1">
            {status === "loyalty" && <UserCheck className="w-3 h-3" />}
            {status === "vip"
              ? "VIP"
              : status.charAt(0).toUpperCase() + status.slice(1)}
          </div>
        </Badge>
      );
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const customer = row.original;
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => console.log("Edit", customer.id)}>
              Edit customer
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => console.log("Email", customer.id)}>
              Send email
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => console.log("SMS", customer.id)}>
              Send SMS
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];

export function CustomersPage() {
  return (
    <AdminLayout currentPath="/admin/customers">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              Customer Management
            </h2>
            <p className="text-gray-600 mt-1">
              Manage customers and marketing campaigns
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Email Campaign
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              SMS Campaign
            </Button>
            <Button className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Add Customer
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-sm font-medium text-gray-700">
              Total Customers
            </h3>
            <p className="text-2xl font-bold text-gray-900 mt-1">2,345</p>
            <p className="text-sm text-green-600 mt-1">+12% this month</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-sm font-medium text-gray-700">
              Active Customers
            </h3>
            <p className="text-2xl font-bold text-gray-900 mt-1">1,876</p>
            <p className="text-sm text-gray-600 mt-1">Last 30 days</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-sm font-medium text-gray-700">
              Avg. Order Value
            </h3>
            <p className="text-2xl font-bold text-gray-900 mt-1">€24.50</p>
            <p className="text-sm text-green-600 mt-1">+8% from last month</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-sm font-medium text-gray-700">
              Loyalty Members
            </h3>
            <p className="text-2xl font-bold text-gray-900 mt-1">789</p>
            <p className="text-sm text-gray-600 mt-1">33.6% of customers</p>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search customers by name, email, or phone..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
              <option value="">All Customers</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="loyalty">Loyalty Members</option>
              <option value="vip">VIP Customers</option>
            </select>
            <select className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
              <option value="">Registration Date</option>
              <option value="last-week">Last Week</option>
              <option value="last-month">Last Month</option>
              <option value="last-3-months">Last 3 Months</option>
              <option value="last-year">Last Year</option>
            </select>
          </div>
        </div>

        {/* Customers Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              All Customers
            </h3>
            <p className="text-sm text-gray-600">
              Manage your customer database
            </p>
          </div>
          <DataTable columns={customersColumns} data={customersData} />
        </div>
      </div>
    </AdminLayout>
  );
}
