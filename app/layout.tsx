import type { Metadata } from "next";
import "./globals.css";
// UPDATED: Use relative path to resolve correctly during build
import { validateProductionEnv } from "../lib/env-check";

// Run environment validation at runtime
if (process.env.NODE_ENV === 'production') {
  validateProductionEnv();
}

export const metadata: Metadata = {
  title: "Brownstone AI & Infrastructure",
  description: "Fractional CIO & AI Strategist",
  icons: {
    icon: '/favicon.svg',
  },
};

// CORRECTED: Ensure this is 'export default function'
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;700;900&family=Outfit:wght@300;400;600;800&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased font-outfit text-gray-800">
          {children}
        </body>
      </html>
    );
}