
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
metadataBase: new URL("https://hardex-construction-kmiv.vercel.app"),
  title: {
    default: "HARDEX Building & Construction Company | Kenya",
    template: "%s | HARDEX Construction",
  },

  description:
    "HARDEX Building and Construction Company in Kenya. Explore our building construction, architectural design, civil engineering, renovation and finishing services.",

  keywords: [
    "HARDEX Building and Construction",
    "Construction Company in Kenya",
    "Building Contractors Kenya",
    "Building Construction Kenya",
    "Architectural Design Kenya",
    "Civil Engineering Kenya",
    "Renovation Services Kenya",
    "Construction Services Kenya",
  ],

  applicationName: "HARDEX Building and Construction Company",

  openGraph: {
    title: "HARDEX Building & Construction Company",
    description:
      "Building Excellence. Delivering Trust. Discover HARDEX building and construction services in Kenya.",
    siteName: "HARDEX Building and Construction Company",
    locale: "en_KE",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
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
