import type { Metadata } from "next";
import Script from "next/script";
import { SIGNED_IN_SCRIPT } from "@/lib/signed-in-script";
import { THEME_SCRIPT } from "@/lib/theme-script";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://orunbase.com"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }}
        />
        <Script
          id="signed-in-redirect"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: SIGNED_IN_SCRIPT }}
        />
        {children}
      </body>
    </html>
  );
}
