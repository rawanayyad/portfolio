import type { Metadata } from "next";
import localFont from "next/font/local";
import { me } from "@/lib/data";
import "./themes.css";
import "./globals.css";

const poppins = localFont({
  src: [
    { path: "./fonts/poppins-400.woff2", weight: "400" },
    { path: "./fonts/poppins-500.woff2", weight: "500" },
    { path: "./fonts/poppins-600.woff2", weight: "600" },
    { path: "./fonts/poppins-700.woff2", weight: "700" },
  ],
});

export const metadata: Metadata = {
  title: `${me.name}, ${me.role.toLowerCase()}`,
  description: me.intro,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={poppins.className}>{children}</body>
    </html>
  );
}
