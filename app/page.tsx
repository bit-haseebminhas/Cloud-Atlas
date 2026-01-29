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
    document.title = cloudProvider === "azure"
      ? "Azure Atlas | BITSUMMIT"
      : "AWS Atlas | BITSUMMIT";
  }, [cloudProvider]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        cloudProvider={cloudProvider}
        onCloudChange={setCloudProvider}
      />
      <main className="flex-1 container mx-auto px-2 sm:px-4 py-4 sm:py-8">
        <div className="text-center mb-4 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 flex items-center justify-center gap-2 sm:gap-3">
            {cloudProvider === "azure" ? (
              <>
                <img
                  src="/logos/microsoft-azure.svg"
                  alt="Azure"
                  className="h-8 sm:h-10 md:h-12 w-auto"
                />
                Azure Atlas
              </>
            ) : (
              <>
                <img
                  src={mounted && resolvedTheme === "dark" ? "/logos/aws-white.svg" : "/logos/aws.svg"}
                  alt="AWS"
                  className="h-6 sm:h-8 md:h-10 w-auto"
                />
                AWS Atlas
              </>
            )}
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-2">
            Bringing together core cloud content to supercharge your
            productivity. Explore naming conventions, code examples, and more for Azure and AWS.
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
          <span>Azure, AWS & Cloud Consulting</span>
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
