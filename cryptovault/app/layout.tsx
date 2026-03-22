import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CryptoVault — Take Control of Your Digital Assets",
  description:
    "The most powerful crypto portfolio manager. Real-time analytics, seamless swaps, and institutional-grade security.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-bg text-white antialiased font-body">{children}</body>
    </html>
  );
}
