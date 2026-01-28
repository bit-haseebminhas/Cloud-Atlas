import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Azure Atlas | BITSUMMIT",
  description:
    "Bringing together core Azure content to supercharge your productivity. Explore Azure services, naming conventions, and infrastructure as code examples.",
  keywords: [
    "Azure",
    "Microsoft Azure",
    "Cloud",
    "Infrastructure",
    "Terraform",
    "Bicep",
    "ARM",
    "BITSUMMIT",
    "Azure Atlas",
  ],
  authors: [{ name: "BITSUMMIT" }],
  icons: {
    icon: "/logos/bitsummit-icon.svg",
    apple: "/logos/bitsummit-icon.svg",
  },
  openGraph: {
    title: "Azure Atlas | BITSUMMIT",
    description:
      "Bringing together core Azure content to supercharge your productivity.",
    url: "https://azureatlas.bitsummit.com",
    siteName: "Azure Atlas",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
