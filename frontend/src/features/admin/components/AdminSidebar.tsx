"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  ShoppingCart,
  CreditCard,
  Package,
  Users,
  Settings,
  ChevronDown,
} from "lucide-react";
import { AdminMenuItem } from "../types";

const adminMenuItems: AdminMenuItem[] = [
  {
    id: "orders",
    label: "Orders",
    icon: ShoppingCart,
    href: "/admin/orders",
  },
  {
    id: "pos",
    label: "PoS",
    icon: CreditCard,
    href: "/admin/pos",
  },
  {
    id: "products",
    label: "Products",
    icon: Package,
    href: "/admin/products",
    subItems: [
      {
        id: "categories",
        label: "Categories",
        href: "/admin/products/categories",
      },
      {
        id: "products-list",
        label: "Products",
        href: "/admin/products/list",
      },
    ],
  },
  {
    id: "marketing",
    label: "Marketing",
    icon: Users,
    href: "/admin/marketing",
    subItems: [
      {
        id: "customers",
        label: "Customers",
        href: "/admin/marketing/customers",
      },
      {
        id: "email-marketing",
        label: "Email Marketing",
        href: "/admin/marketing/email",
      },
      {
        id: "sms-marketing",
        label: "SMS Marketing",
        href: "/admin/marketing/sms",
      },
    ],
  },
  {
    id: "settings",
    label: "Settings",
    icon: Settings,
    href: "/admin/settings",
    subItems: [
      {
        id: "restaurant",
        label: "Restaurant",
        href: "/admin/settings/restaurant",
      },
      {
        id: "brand-theme",
        label: "Brand & Theme",
        href: "/admin/settings/brand-theme",
      },
      {
        id: "users",
        label: "Users",
        href: "/admin/settings/users",
      },
      {
        id: "payment",
        label: "Payment",
        href: "/admin/settings/payment",
      },
      {
        id: "logistics",
        label: "Logistics",
        href: "/admin/settings/logistics",
      },
      {
        id: "security",
        label: "Security",
        href: "/admin/settings/security",
      },
    ],
  },
];

interface MenuItemProps {
  item: AdminMenuItem;
  currentPath?: string;
}

function MenuItem({ item, currentPath }: MenuItemProps) {
  const hasSubItems = item.subItems && item.subItems.length > 0;
  const isActive = currentPath === item.href;
  const hasActiveSubItem = item.subItems?.some(
    (subItem) => currentPath === subItem.href
  );

  if (hasSubItems) {
    return (
      <Collapsible>
        <SidebarMenuItem>
          <CollapsibleTrigger asChild>
            <SidebarMenuButton
              isActive={isActive || hasActiveSubItem}
              className="w-full"
              asChild
            >
              <div>
                {/* <Link href={item.href}> */}
                <item.icon className="size-4" />
                <span>{item.label}</span>
                <ChevronDown className="ml-auto size-4 transition-transform group-data-[state=open]/collapsible:rotate-180" />
                {/* </Link> */}
              </div>
            </SidebarMenuButton>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <SidebarMenuSub>
              {item.subItems?.map((subItem) => (
                <SidebarMenuSubItem key={subItem.id}>
                  <SidebarMenuSubButton
                    asChild
                    isActive={currentPath === subItem.href}
                  >
                    <Link href={subItem.href}>
                      <span>{subItem.label}</span>
                    </Link>
                  </SidebarMenuSubButton>
                </SidebarMenuSubItem>
              ))}
            </SidebarMenuSub>
          </CollapsibleContent>
        </SidebarMenuItem>
      </Collapsible>
    );
  }

  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild isActive={isActive}>
        <Link href={item.href} className="w-full">
          <item.icon className="size-4" />
          <span>{item.label}</span>
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="px-4 py-2">
          <h2 className="text-lg font-semibold">Admin Dashboard</h2>
          <p className="text-sm text-muted-foreground">
            Manage your restaurant
          </p>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {adminMenuItems.map((item) => (
                <MenuItem key={item.id} item={item} currentPath={pathname} />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarGroup>
          <SidebarGroupLabel>Quick Stats</SidebarGroupLabel>
          <SidebarGroupContent>
            <div className="space-y-2 px-4 py-2 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">
                  Today&apos;s Orders
                </span>
                <span className="font-medium text-green-600">24</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Revenue</span>
                <span className="font-medium text-green-600">€1,245</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Active Products</span>
                <span className="font-medium">87</span>
              </div>
            </div>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarFooter>
    </Sidebar>
  );
}
