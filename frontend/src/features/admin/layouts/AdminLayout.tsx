"use client";

import React from "react";
import { usePathname } from "next/navigation";
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { AdminSidebar } from "../components/AdminSidebar";
import { AdminTopBar } from "../components/AdminTopBar";
import { AdminLayoutProps } from "../types";

export function AdminLayout({ children, currentPath }: AdminLayoutProps) {
  const pathname = usePathname();
  const actualCurrentPath = currentPath || pathname;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Top Bar */}
      <AdminTopBar title={getPageTitle(actualCurrentPath)} />

      {/* Main Content with Sidebar */}
      <SidebarProvider>
        <AdminSidebar />
        <SidebarInset>
          {/* Secondary Header with Sidebar Toggle */}
          <header className="flex h-12 shrink-0 items-center gap-2 px-4 bg-white border-b border-gray-100">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <div className="flex items-center">
              <span className="text-sm text-gray-600">
                {getPageBreadcrumb(actualCurrentPath)}
              </span>
            </div>
          </header>

          {/* Page Content */}
          <div className="flex flex-1 flex-col gap-4 p-4 pt-0">{children}</div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}

function getPageTitle(currentPath?: string): string {
  const pathTitleMap: Record<string, string> = {
    "/admin/orders": "Orders",
    "/admin/pos": "Point of Sale",
    "/admin/products": "Products",
    "/admin/products/categories": "Product Categories",
    "/admin/products/list": "Products List",
    "/admin/marketing": "Marketing",
    "/admin/marketing/customers": "Customers",
    "/admin/marketing/email": "Email Marketing",
    "/admin/marketing/sms": "SMS Marketing",
    "/admin/settings": "Settings",
    "/admin/settings/restaurant": "Restaurant Settings",
    "/admin/settings/brand-theme": "Brand & Theme",
    "/admin/settings/users": "User Management",
    "/admin/settings/payment": "Payment Settings",
    "/admin/settings/logistics": "Logistics Settings",
    "/admin/settings/security": "Security Settings",
    "/admin/configuration": "Configuration", // Legacy support
  };

  return pathTitleMap[currentPath || "/admin/orders"] || "Dashboard";
}

function getPageBreadcrumb(currentPath?: string): string {
  const pathBreadcrumbMap: Record<string, string> = {
    "/admin/orders": "Admin / Orders",
    "/admin/pos": "Admin / Point of Sale",
    "/admin/products": "Admin / Products",
    "/admin/products/categories": "Admin / Products / Categories",
    "/admin/products/list": "Admin / Products / List",
    "/admin/marketing": "Admin / Marketing",
    "/admin/marketing/customers": "Admin / Marketing / Customers",
    "/admin/marketing/email": "Admin / Marketing / Email",
    "/admin/marketing/sms": "Admin / Marketing / SMS",
    "/admin/settings": "Admin / Settings",
    "/admin/settings/restaurant": "Admin / Settings / Restaurant",
    "/admin/settings/brand-theme": "Admin / Settings / Brand & Theme",
    "/admin/settings/users": "Admin / Settings / Users",
    "/admin/settings/payment": "Admin / Settings / Payment",
    "/admin/settings/logistics": "Admin / Settings / Logistics",
    "/admin/settings/security": "Admin / Settings / Security",
    "/admin/configuration": "Admin / Configuration",
  };

  return (
    pathBreadcrumbMap[currentPath || "/admin/orders"] || "Admin / Dashboard"
  );
}
