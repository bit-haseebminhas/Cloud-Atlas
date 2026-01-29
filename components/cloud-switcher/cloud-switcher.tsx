"use client";

import { CloudProvider } from "@/types/resource";
import { cn } from "@/lib/utils";

interface CloudSwitcherProps {
  currentCloud: CloudProvider;
  onCloudChange: (cloud: CloudProvider) => void;
  className?: string;
}

export function CloudSwitcher({ currentCloud, onCloudChange, className }: CloudSwitcherProps) {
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
        {/* Light mode AWS logo */}
        <img
          src="/logos/aws.svg"
          alt="AWS"
          className="h-4 w-4 block dark:hidden"
        />
        {/* Dark mode AWS logo */}
        <img
          src="/logos/aws-white.svg"
          alt="AWS"
          className="h-4 w-4 hidden dark:block"
        />
        <span className="hidden sm:inline">AWS</span>
      </button>
    </div>
  );
}
