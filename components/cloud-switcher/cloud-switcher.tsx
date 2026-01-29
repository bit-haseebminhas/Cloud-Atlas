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
    <div className={cn("inline-flex items-center gap-1", className)}>
      <button
        onClick={() => onCloudChange("azure")}
        className={cn(
          "px-3 py-1.5 text-sm font-medium rounded-md transition-all",
          currentCloud === "azure"
            ? "bg-primary/10 text-primary"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        Azure
      </button>
      <span className="text-muted-foreground/50">|</span>
      <button
        onClick={() => onCloudChange("aws")}
        className={cn(
          "px-3 py-1.5 text-sm font-medium rounded-md transition-all",
          currentCloud === "aws"
            ? "bg-primary/10 text-primary"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        AWS
      </button>
    </div>
  );
}
