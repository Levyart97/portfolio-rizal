import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muhamad Rizal Fahlepi — IT Infrastructure & AI-Assisted Engineer",
  description: "Portfolio of Muhamad Rizal Fahlepi: IT infrastructure, network operations, ML pipelines and web apps.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
