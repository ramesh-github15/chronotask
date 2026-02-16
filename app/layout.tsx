import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChronoTask",
  description: "Think, plan, and track all in one place",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#f5f5f5] text-gray-900">
        {children}
      </body>
    </html>
  );
}
