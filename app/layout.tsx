import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shaik Amith | Non-Voice Process & Backend Operations",
  description:
    "Professional portfolio of Shaik Amith, an MBA graduate seeking opportunities in Non-Voice Process, Backend Operations, data handling, and process support.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Shaik Amith | Professional Portfolio",
    description: "Non-Voice Process Executive · Backend Operations · MBA in Human Resources",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
