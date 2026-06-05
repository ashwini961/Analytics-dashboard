import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "CryptoDash - Cryptocurrency Analytics Dashboard",
  description:
    "Real-time cryptocurrency tracking, portfolio management, and market analytics dashboard built with Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <Script id="dark-mode-init" strategy="beforeInteractive">
          {`try {
            if (localStorage.getItem("darkMode") === "true") {
              document.documentElement.classList.add("dark");
            }
          } catch (e) {}`}
        </Script>
        {children}
      </body>
    </html>
  );
}
