import type { Metadata } from "next";
import { SiteData } from "@/types/template.type";
import "./globals.css";

export const metadata: Metadata = {
  title: SiteData.title,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={SiteData.language}
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
