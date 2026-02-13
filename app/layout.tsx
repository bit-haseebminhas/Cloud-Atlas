import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cloud Atlas | BITSUMMIT",
  description:
    "Your complete guide to Azure, AWS, and GCP cloud services. Explore 400+ services with naming conventions, Terraform, Bicep, CloudFormation, CDK, and Deployment Manager code examples.",
  keywords: [
    "Azure",
    "AWS",
    "GCP",
    "Microsoft Azure",
    "Amazon Web Services",
    "Google Cloud Platform",
    "Google Cloud",
    "Cloud",
    "Infrastructure as Code",
    "IaC",
    "Terraform",
    "Bicep",
    "ARM",
    "CloudFormation",
    "CDK",
    "Deployment Manager",
    "gcloud",
    "Cloud Architecture",
    "BITSUMMIT",
    "Cloud Atlas",
    "Azure Atlas",
    "AWS Atlas",
    "GCP Atlas",
    "Cloud Services",
    "Cloud Resources",
    "Naming Conventions",
  ],
  authors: [{ name: "BITSUMMIT" }],
  icons: {
    icon: "/logos/bitsummit-icon.svg",
    apple: "/logos/bitsummit-icon.svg",
  },
  openGraph: {
    title: "Cloud Atlas | BITSUMMIT",
    description:
      "Your complete guide to Azure, AWS, and GCP cloud services. Explore 400+ services with naming conventions and infrastructure as code examples.",
    url: "https://cloudatlas.bitsummit.com",
    siteName: "Cloud Atlas",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cloud Atlas | BITSUMMIT",
    description:
      "Your complete guide to Azure, AWS, and GCP cloud services. Explore 400+ services with IaC examples.",
  },
  alternates: {
    canonical: "https://cloudatlas.bitsummit.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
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
