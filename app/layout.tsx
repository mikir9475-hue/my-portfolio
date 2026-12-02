
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mikir Getasew | Computer Science Student",
  description:
    "Portfolio of Mikir Getasew, a Computer Science student and aspiring web developer at Injibara University.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
