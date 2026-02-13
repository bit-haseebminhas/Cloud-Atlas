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
    <div className={cn(
      "inline-flex rounded-full bg-muted/60 p-1.5 shadow-inner",
      className
    )}>
      <button
        onClick={() => onCloudChange("azure")}
        className={cn(
          "inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold rounded-full",
          "transition-all duration-300 ease-out",
          "min-w-[100px] justify-center",
          currentCloud === "azure"
            ? "bg-[#0078D4] text-white shadow-lg"
            : "text-muted-foreground hover:text-foreground hover:bg-muted/80"
        )}
        style={currentCloud === "azure" ? {
          boxShadow: "0 4px 14px rgba(0, 120, 212, 0.4)"
        } : {}}
      >
        <img
          src="/logos/microsoft-azure.svg"
          alt=""
          className={cn(
            "h-4 w-4 transition-all duration-300",
            currentCloud === "azure" ? "brightness-0 invert" : "opacity-60"
          )}
        />
        <span className="font-display tracking-tight">Azure</span>
      </button>
      <button
        onClick={() => onCloudChange("aws")}
        className={cn(
          "inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold rounded-full",
          "transition-all duration-300 ease-out",
          "min-w-[100px] justify-center",
          currentCloud === "aws"
            ? "bg-[#FF9900] text-white shadow-lg"
            : "text-muted-foreground hover:text-foreground hover:bg-muted/80"
        )}
        style={currentCloud === "aws" ? {
          boxShadow: "0 4px 14px rgba(255, 153, 0, 0.4)"
        } : {}}
      >
        <img
          src="/logos/aws.svg"
          alt=""
          className={cn(
            "h-4 w-4 transition-all duration-300",
            currentCloud === "aws" ? "brightness-0 invert" : "opacity-60"
          )}
        />
        <span className="font-display tracking-tight">AWS</span>
      </button>
      <button
        onClick={() => onCloudChange("gcp")}
        className={cn(
          "inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold rounded-full",
          "transition-all duration-300 ease-out",
          "min-w-[100px] justify-center",
          currentCloud === "gcp"
            ? "bg-[#4285F4] text-white shadow-lg"
            : "text-muted-foreground hover:text-foreground hover:bg-muted/80"
        )}
        style={currentCloud === "gcp" ? {
          boxShadow: "0 4px 14px rgba(66, 133, 244, 0.4)"
        } : {}}
      >
        <img
          src="/logos/google-cloud.svg"
          alt=""
          className={cn(
            "h-4 w-4 transition-all duration-300",
            currentCloud === "gcp" ? "brightness-0 invert" : "opacity-60"
          )}
        />
        <span className="font-display tracking-tight">GCP</span>
      </button>
    </div>
  );
}
