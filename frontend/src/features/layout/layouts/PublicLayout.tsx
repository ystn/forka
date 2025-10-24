"use client";

import React from "react";
import { PublicAdminTopBar } from "../components/PublicAdminTopBar";

interface PublicLayoutProps {
  children: React.ReactNode;
  showAdminBar?: boolean;
}

export function PublicLayout({
  children,
  showAdminBar = true,
}: PublicLayoutProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Admin Top Bar */}
      {showAdminBar && <PublicAdminTopBar />}

      {/* Main Content */}
      <main className="flex-1">{children}</main>
    </div>
  );
}
