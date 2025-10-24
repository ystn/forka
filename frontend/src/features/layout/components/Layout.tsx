import Navbar from "./Navbar";
import Footer from "./Footer";
import { LayoutProps } from "../types";
import { PublicAdminTopBar } from "./PublicAdminTopBar";

export default function Layout({ children, restaurantConfig }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <PublicAdminTopBar />
      <Navbar restaurantConfig={restaurantConfig} />
      <main className="flex-grow">{children}</main>
      <Footer restaurantConfig={restaurantConfig} />
    </div>
  );
}
