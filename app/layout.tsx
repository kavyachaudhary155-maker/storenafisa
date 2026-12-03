import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nafisa Boutique | Sarees",
  description: "Explore sarees from Nafisa Boutique.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
