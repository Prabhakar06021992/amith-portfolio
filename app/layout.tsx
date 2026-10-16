import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prabhakar Suvari | Frontend & Full-Stack Developer",
  description:
    "Portfolio of Prabhakar Suvari, a frontend and full-stack developer specializing in React, Next.js, JavaScript, Node.js, and databases.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Prabhakar Suvari | Developer Portfolio",
    description: "Building thoughtful, responsive web experiences.",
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
