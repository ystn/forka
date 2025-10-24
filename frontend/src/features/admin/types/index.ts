export interface AdminMenuItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  isActive?: boolean;
  subItems?: AdminSubMenuItem[];
}

export interface AdminSubMenuItem {
  id: string;
  label: string;
  href: string;
  isActive?: boolean;
}

export interface AdminSidebarProps {
  className?: string;
}

export interface AdminLayoutProps {
  children: React.ReactNode;
  currentPath?: string;
}
