"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Header } from "@/components/layout/header";
import { PeriodicTableGrid } from "@/components/periodic-table/grid";
import { CloudProvider } from "@/types/resource";

function getDefaultCloudFromHostname(): CloudProvider {
  if (typeof window === "undefined") return "azure";

  const hostname = window.location.hostname.toLowerCase();
  if (hostname.includes("awsatlas")) return "aws";
  if (hostname.includes("gcpatlas")) return "gcp";
  if (hostname.includes("azureatlas")) return "azure";
  // cloudatlas.bitsummit.com and others default to azure
  return "azure";
}

export default function Home() {
  const [cloudProvider, setCloudProvider] = useState<CloudProvider>("azure");
  const [isInitialized, setIsInitialized] = useState(false);
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  // Set initial cloud provider based on hostname (client-side only)
  useEffect(() => {
    if (!isInitialized) {
      setCloudProvider(getDefaultCloudFromHostname());
      setIsInitialized(true);
    }
  }, [isInitialized]);

  // Update browser tab title based on selected cloud
  useEffect(() => {
    const titles: Record<CloudProvider, string> = {
      azure: "Azure Atlas | BITSUMMIT",
      aws: "AWS Atlas | BITSUMMIT",
      gcp: "GCP Atlas | BITSUMMIT",
    };
    document.title = titles[cloudProvider];
  }, [cloudProvider]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        cloudProvider={cloudProvider}
        onCloudChange={setCloudProvider}
      />
      <main className="flex-1" style={{ width: "100%", padding: "2rem" }}>
        <div className="text-center mb-6 sm:mb-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 font-display tracking-tight bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
            {{ azure: "Azure Services", aws: "AWS Services", gcp: "GCP Services" }[cloudProvider]}
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
            Explore {{ azure: "180+", aws: "140+", gcp: "100+" }[cloudProvider]} {{ azure: "Azure", aws: "AWS", gcp: "GCP" }[cloudProvider]} cloud services with naming conventions and IaC examples
          </p>
        </div>

        <PeriodicTableGrid
          cloudProvider={cloudProvider}
          onCloudChange={setCloudProvider}
        />
      </main>

      <footer className="border-t py-4 sm:py-6 text-center text-xs sm:text-sm text-muted-foreground px-4">
        <p className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2">
          <span>
            Built by{" "}
            <a
              href="https://www.bitsummit.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary hover:underline"
            >
              BITSUMMIT
            </a>
          </span>
          <span className="hidden sm:inline">|</span>
          <span>Azure, AWS, GCP & Cloud Consulting</span>
          <span className="hidden sm:inline">|</span>
          <a
            href="https://www.bitsummit.com/contact"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary hover:underline"
          >
            Contact Us
          </a>
        </p>
      </footer>
    </div>
  );
}
