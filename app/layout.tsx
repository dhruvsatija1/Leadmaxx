import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LeadMaxx — Revenue Command Center",
  description: "An agent-ready lead operating system for revenue leaders."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}