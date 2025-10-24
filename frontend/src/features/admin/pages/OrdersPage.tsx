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
import { AdminLayout } from "../layouts/AdminLayout";
import { DataTable } from "../components/DataTable";
import { Plus, Filter, MoreHorizontal } from "lucide-react";

type Order = {
  id: string;
  customer: string;
  items: string;
  amount: string;
  status: "completed" | "preparing" | "pending";
  date: string;
};

const ordersData: Order[] = [
  {
    id: "#ORD-001",
    customer: "John Doe",
    items: "2x Burger Classic, 1x Fries",
    amount: "€24.50",
    status: "completed",
    date: "Oct 8, 2025 14:30",
  },
  {
    id: "#ORD-002",
    customer: "Jane Smith",
    items: "1x Baguette Bavette",
    amount: "€18.75",
    status: "preparing",
    date: "Oct 8, 2025 14:25",
  },
  {
    id: "#ORD-003",
    customer: "Mike Johnson",
    items: "1x Gratin Montagnard, 1x Drink",
    amount: "€32.00",
    status: "pending",
    date: "Oct 8, 2025 14:20",
  },
];

const ordersColumns: ColumnDef<Order>[] = [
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
    accessorKey: "items",
    header: "Items",
    cell: ({ row }) => (
      <div className="text-sm text-gray-600 max-w-xs truncate">
        {row.getValue("items")}
      </div>
    ),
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
    cell: ({ row }) => (
      <div className="text-sm text-gray-600">{row.getValue("date")}</div>
    ),
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const order = row.original;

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
            <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(order.id)}
            >
              Copy order ID
            </DropdownMenuItem>
            <DropdownMenuItem>View order details</DropdownMenuItem>
            <DropdownMenuItem>Edit order</DropdownMenuItem>
            <DropdownMenuItem className="text-red-600">
              Cancel order
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];

export function OrdersPage() {
  return (
    <AdminLayout currentPath="/admin/orders">
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              Orders Management
            </h2>
            <p className="text-gray-600 mt-1">Manage all restaurant orders</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="flex items-center gap-2">
              <Filter className="w-4 h-4" />
              Filter
            </Button>
            <Button className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              New Order
            </Button>
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6">
            <DataTable
              columns={ordersColumns}
              data={ordersData}
              searchKey="customer"
              searchPlaceholder="Search orders by customer name..."
            />
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
