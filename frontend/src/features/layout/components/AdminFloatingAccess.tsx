"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Shield,
  Settings,
  BarChart3,
  Package,
  Users,
  ShoppingCart,
  Eye,
  EyeOff,
  ChevronDown,
  LogOut,
  Menu,
} from "lucide-react";
import { useAdminAuth } from "../hooks/useAdminAuth";

interface AdminFloatingAccessProps {
  variant?: "minimal" | "full";
}

export function AdminFloatingAccess({
  variant = "minimal",
}: AdminFloatingAccessProps) {
  const { isAdmin, login, logout } = useAdminAuth();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (username === "admin" && password === "admin") {
        login();
        setShowLoginModal(false);
        setUsername("");
        setPassword("");
      } else {
        alert("Invalid credentials. Use admin/admin for demo.");
      }
    } catch (error) {
      console.error("Admin login error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const adminMenuItems = [
    { label: "Dashboard", icon: BarChart3, path: "/admin" },
    { label: "Orders", icon: ShoppingCart, path: "/admin/orders" },
    { label: "Products", icon: Package, path: "/admin/products" },
    { label: "Customers", icon: Users, path: "/admin/marketing/customers" },
    { label: "Settings", icon: Settings, path: "/admin/settings" },
  ];

  if (!isAdmin) {
    return (
      <>
        {/* Floating Admin Access Button */}
        <div className="fixed bottom-6 right-6 z-50">
          <Button
            onClick={() => setShowLoginModal(true)}
            className="bg-black hover:bg-gray-800 text-white shadow-lg rounded-full p-3"
            size="sm"
          >
            <Shield className="h-4 w-4" />
          </Button>
        </div>

        {/* Login Modal */}
        <Dialog open={showLoginModal} onOpenChange={setShowLoginModal}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-blue-600" />
                Admin Access
              </DialogTitle>
              <DialogDescription>
                Enter your admin credentials to access the backoffice.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Enter admin username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter admin password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>

              <div className="p-3 bg-gray-50 rounded-lg border">
                <p className="text-sm text-gray-800 mb-2 font-medium">
                  Demo Credentials:
                </p>
                <div className="space-y-1 text-xs">
                  <div>
                    <strong>Username:</strong> admin
                  </div>
                  <div>
                    <strong>Password:</strong> admin
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowLoginModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isLoading || !username || !password}
                  className="flex-1"
                >
                  {isLoading ? "Logging in..." : "Login"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </>
    );
  }

  // Admin is logged in - show admin controls
  if (variant === "minimal") {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button className="bg-black hover:bg-gray-800 text-white shadow-lg rounded-full p-3">
              <Menu className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 bg-white">
            <div className="p-2">
              <div className="flex items-center space-x-2 p-2 bg-black text-white rounded-lg mb-2">
                <Shield className="h-4 w-4" />
                <span className="font-medium text-sm">Admin Mode</span>
              </div>
            </div>

            <DropdownMenuSeparator />

            {adminMenuItems.map((item) => (
              <DropdownMenuItem
                key={item.path}
                onClick={() => router.push(item.path)}
                className="cursor-pointer"
              >
                <item.icon className="mr-2 h-4 w-4" />
                {item.label}
              </DropdownMenuItem>
            ))}

            <DropdownMenuSeparator />

            <DropdownMenuItem
              onClick={() => router.push("/admin")}
              className="cursor-pointer font-medium bg-gray-50"
            >
              <BarChart3 className="mr-2 h-4 w-4" />
              Open Backoffice
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem
              onClick={logout}
              className="cursor-pointer text-red-600 focus:text-red-600"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout Admin
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    );
  }

  // Full admin bar
  return (
    <div className="bg-black text-white border-b border-gray-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <Shield className="h-3 w-3 text-white" />
              </div>
              <span className="text-sm font-medium">Admin Mode</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-gray-600"></div>
            <span className="hidden sm:inline text-xs text-gray-400">
              Backoffice Access Enabled
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <div className="hidden md:flex items-center space-x-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push("/admin/orders")}
                className="text-gray-300 hover:bg-gray-800 hover:text-white text-xs px-3 py-1.5"
              >
                <ShoppingCart className="h-3 w-3 mr-1" />
                Orders
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push("/admin/products")}
                className="text-gray-300 hover:bg-gray-800 hover:text-white text-xs px-3 py-1.5"
              >
                <Package className="h-3 w-3 mr-1" />
                Products
              </Button>
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-gray-800 hover:text-white flex items-center space-x-2"
                >
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-medium">A</span>
                    </div>
                    <span className="hidden sm:inline text-sm">Admin</span>
                  </div>
                  <ChevronDown className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-white">
                {adminMenuItems.map((item) => (
                  <DropdownMenuItem
                    key={item.path}
                    onClick={() => router.push(item.path)}
                    className="cursor-pointer"
                  >
                    <item.icon className="mr-2 h-4 w-4" />
                    {item.label}
                  </DropdownMenuItem>
                ))}

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  onClick={() => router.push("/admin")}
                  className="cursor-pointer font-medium"
                >
                  <BarChart3 className="mr-2 h-4 w-4" />
                  Open Backoffice
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  onClick={logout}
                  className="cursor-pointer text-red-600 focus:text-red-600"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout Admin
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </div>
  );
}
