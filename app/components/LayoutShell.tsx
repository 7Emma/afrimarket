"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

type LayoutShellProps = {
  children: ReactNode;
};

const HIDE_CHROME_ROUTES = new Set(["/login", "/register"]);

export default function LayoutShell({ children }: LayoutShellProps) {
  const pathname = usePathname();
  const hideChrome = HIDE_CHROME_ROUTES.has(pathname);

  if (hideChrome) {
    return <main className="min-h-screen">{children}</main>;
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </>
  );
}
