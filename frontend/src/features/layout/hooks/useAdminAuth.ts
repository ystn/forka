"use client";

import { useState, useEffect } from "react";

export function useAdminAuth() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check admin authentication status
    const checkAdminAuth = () => {
      try {
        const adminAuth = localStorage.getItem("adminAuth");
        setIsAdmin(adminAuth === "true");
      } catch (error) {
        console.error("Error checking admin auth:", error);
        setIsAdmin(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkAdminAuth();

    // Listen for storage changes (in case admin logs in/out in another tab)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "adminAuth") {
        setIsAdmin(e.newValue === "true");
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const login = () => {
    localStorage.setItem("adminAuth", "true");
    setIsAdmin(true);
  };

  const logout = () => {
    localStorage.removeItem("adminAuth");
    setIsAdmin(false);
  };

  return {
    isAdmin,
    isLoading,
    login,
    logout,
  };
}
