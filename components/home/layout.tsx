import type { Metadata } from "next";
import { brand } from "@/constants/brand";

export const metadata: Metadata = {
  title: brand.seo.title,
  description: brand.seo.description,
};

export default function LandingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="relative min-h-screen bg-background transition-colors duration-300">
      {children}
    </div>
  );
}
