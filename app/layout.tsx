import type { Metadata } from "next";
import "./globals.css";
import LayoutShell from "./components/LayoutShell";
import Providers from "./components/Providers";

export const metadata: Metadata = {
  title: "AfriMarket - Supermarche en ligne",
  description: "Votre supermarche en ligne de confiance",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        <Providers>
          <LayoutShell>{children}</LayoutShell>
        </Providers>
      </body>
    </html>
  );
}
