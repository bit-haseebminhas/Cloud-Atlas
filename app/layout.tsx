import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Azure Periodic Table | BITSUMMIT",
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
  ],
  authors: [{ name: "BITSUMMIT" }],
  openGraph: {
    title: "Azure Periodic Table | BITSUMMIT",
    description:
      "Bringing together core Azure content to supercharge your productivity.",
    url: "https://azureperiodictable.bitsummit.com",
    siteName: "Azure Periodic Table",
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
