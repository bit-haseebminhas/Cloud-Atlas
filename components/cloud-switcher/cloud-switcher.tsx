"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { CloudProvider } from "@/types/resource";
import { cn } from "@/lib/utils";

interface CloudSwitcherProps {
  currentCloud: CloudProvider;
  onCloudChange: (cloud: CloudProvider) => void;
  className?: string;
}

export function CloudSwitcher({ currentCloud, onCloudChange, className }: CloudSwitcherProps) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const awsLogo = mounted && resolvedTheme === "dark" ? "/logos/aws-white.svg" : "/logos/aws.svg";

  return (
    <div className={cn("inline-flex rounded-lg border bg-muted p-1", className)}>
      <button
        onClick={() => onCloudChange("azure")}
        className={cn(
          "inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-all",
          currentCloud === "azure"
            ? "bg-background text-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        <img
          src="/logos/microsoft-azure.svg"
          alt="Azure"
          className="h-4 w-4"
        />
        <span className="hidden sm:inline">Azure</span>
      </button>
      <button
        onClick={() => onCloudChange("aws")}
        className={cn(
          "inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-all",
          currentCloud === "aws"
            ? "bg-background text-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        <img
          src={awsLogo}
          alt="AWS"
          className="h-4 w-4"
        />
        <span className="hidden sm:inline">AWS</span>
      </button>
    </div>
  );
}
