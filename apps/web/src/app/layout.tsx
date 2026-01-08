import type { Metadata } from "next";
import { Header } from "@/components/shared/header";
import { Toast } from "@/components/shared/toast";
import { Providers } from "./provider";
import { LayoutClient } from "./layout-client";

import "./globals.css";

/**
 * Metadata base de la app
 */
export const metadata: Metadata = {
  title: "TaskFlow",
  description: "A modern task management experience",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <Providers>
          {/* Todo lo client-only va aquí */}
          <LayoutClient />
          <Header />
          {children}
          <Toast />
        </Providers>
      </body>
    </html>
  );
}
