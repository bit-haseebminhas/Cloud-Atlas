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
    <div className={cn("inline-flex rounded-full bg-muted/80 p-1", className)}>
      <button
        onClick={() => onCloudChange("azure")}
        className={cn(
          "px-4 py-1.5 text-sm font-semibold rounded-full transition-all",
          currentCloud === "azure"
            ? "bg-[#0078D4] text-white shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        Azure
      </button>
      <button
        onClick={() => onCloudChange("aws")}
        className={cn(
          "px-4 py-1.5 text-sm font-semibold rounded-full transition-all",
          currentCloud === "aws"
            ? "bg-[#FF9900] text-white shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        AWS
      </button>
    </div>
  );
}
