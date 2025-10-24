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
import { Plus, Package, MoreHorizontal } from "lucide-react";

type Product = {
  id: string;
  name: string;
  category: string;
  price: string;
  status: "active" | "inactive" | "out-of-stock";
  sales: number;
  image: string;
};

const productsData: Product[] = [
  {
    id: "PRD-001",
    name: "Burger Classic",
    category: "Burgers",
    price: "€12.50",
    status: "active",
    sales: 145,
    image: "/images/majestic/burger-classic/menu-180.jpeg",
  },
  {
    id: "PRD-002",
    name: "Baguette Bavette Épicée",
    category: "Baguettes",
    price: "€9.75",
    status: "active",
    sales: 98,
    image: "/images/majestic/baguette/baguette-bavette-epicee.jpeg",
  },
  {
    id: "PRD-003",
    name: "Gratin Montagnard",
    category: "Gratins",
    price: "€14.20",
    status: "out-of-stock",
    sales: 67,
    image: "/images/majestic/creamy-gratin-club/gratin-montagnard.jpeg",
  },
  {
    id: "PRD-004",
    name: "Le Frenchie Fondant",
    category: "Burgers",
    price: "€13.80",
    status: "active",
    sales: 89,
    image: "/images/majestic/burgers-maison/le-frenchie-fondant.jpeg",
  },
];

const productsColumns: ColumnDef<Product>[] = [
  {
    accessorKey: "name",
    header: "Product",
    cell: ({ row }) => {
      const product = row.original;
      return (
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gray-100 rounded-md overflow-hidden">
            <div className="w-full h-full bg-gray-200"></div>
          </div>
          <div>
            <p className="font-medium text-gray-900">{product.name}</p>
            <p className="text-sm text-gray-600">SKU: {product.id}</p>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "category",
    header: "Category",
  },
  {
    accessorKey: "price",
    header: "Price",
    cell: ({ row }) => (
      <div className="font-semibold">{row.getValue("price")}</div>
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
            status === "active"
              ? "default"
              : status === "out-of-stock"
              ? "destructive"
              : "secondary"
          }
          className={
            status === "active"
              ? "bg-green-100 text-green-800 hover:bg-green-100"
              : status === "out-of-stock"
              ? "bg-red-100 text-red-800 hover:bg-red-100"
              : "bg-gray-100 text-gray-800 hover:bg-gray-100"
          }
        >
          {status === "out-of-stock" ? "Out of Stock" : 
           status.charAt(0).toUpperCase() + status.slice(1)}
        </Badge>
      );
    },
  },
  {
    accessorKey: "sales",
    header: "Sales",
    cell: ({ row }) => (
      <div className="text-gray-600">{row.getValue("sales")}</div>
    ),
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const product = row.original;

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
              onClick={() => navigator.clipboard.writeText(product.id)}
            >
              Copy product ID
            </DropdownMenuItem>
            <DropdownMenuItem>View product details</DropdownMenuItem>
            <DropdownMenuItem>Edit product</DropdownMenuItem>
            <DropdownMenuItem>Duplicate product</DropdownMenuItem>
            <DropdownMenuItem className="text-red-600">
              Delete product
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];

export function ProductsPage() {
  return (
    <AdminLayout currentPath="/admin/products">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              Products Management
            </h2>
            <p className="text-gray-600 mt-1">
              Manage your menu items and categories
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="flex items-center gap-2">
              <Package className="w-4 h-4" />
              Categories
            </Button>
            <Button className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Add Product
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-sm font-medium text-gray-700">Total Products</h3>
            <p className="text-2xl font-bold text-gray-900 mt-1">87</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-sm font-medium text-gray-700">Categories</h3>
            <p className="text-2xl font-bold text-gray-900 mt-1">5</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-sm font-medium text-gray-700">Out of Stock</h3>
            <p className="text-2xl font-bold text-red-600 mt-1">3</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-sm font-medium text-gray-700">Best Seller</h3>
            <p className="text-sm font-medium text-gray-900 mt-1">
              Burger Classic
            </p>
          </div>
        </div>

        {/* Products Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6">
            <DataTable
              columns={productsColumns}
              data={productsData}
              searchKey="name"
              searchPlaceholder="Search products..."
            />
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}