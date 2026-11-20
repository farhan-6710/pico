"use client";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { brand } from "@/constants/brand";

export const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-border bg-background">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="font-bold text-lg text-foreground tracking-tight">
            {brand.name}
          </span>
          <p className="text-sm text-muted-foreground mt-1">
            {brand.shortDescription}
          </p>
        </div>

        <div className="flex gap-8 text-sm text-muted-foreground font-medium">
          {/* Placeholder links if needed, or just copyright */}
          <span>© {new Date().getFullYear()} {brand.name}</span>
          <Link
            href={brand.author.url}
            target="_blank"
            className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
          >
            By {brand.author.name}
            <ExternalLink className="size-3" />
          </Link>
        </div>
      </div>
    </footer>
  );
};
