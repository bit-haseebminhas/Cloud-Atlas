"use client";

import { AzureResource, getCategoryConfig } from "@/types/resource";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useState } from "react";

interface ResourceCardProps {
  resource: AzureResource;
  muted?: boolean;
  size?: number;
  onClick?: () => void;
  isMobile?: boolean;
}

// Helper to generate Azure icon URL from namespace
function getAzureIconUrl(namespace: string): string {
  // Extract the service name from namespace (e.g., "Microsoft.Compute/virtualMachines" -> "Virtual-Machine")
  const parts = namespace.split("/");
  const servicePart = parts[parts.length - 1] || parts[0];

  // Convert to kebab case for Azure icon naming
  const iconName = servicePart
    .replace(/([a-z])([A-Z])/g, "$1-$2")
    .toLowerCase();

  // Use Azure icons from Microsoft's CDN
  return `https://raw.githubusercontent.com/microsoft/azure-icons/main/icons/${iconName}.svg`;
}

export function ResourceCard({ resource, muted = false, size = 72, onClick, isMobile = false }: ResourceCardProps) {
  const category = getCategoryConfig(resource.category);
  const [iconError, setIconError] = useState(false);

  // Muted color (gray) for when category filter is active and this card doesn't match
  const backgroundColor = muted ? "#9ca3af" : category.color;
  const textColorClass = muted ? "text-gray-600" : category.textClass;

  // Calculate scale factor based on size
  const scale = size / 72;
  const iconSize = Math.round(14 * scale);
  const prefixSize = Math.round(14 * scale);
  const nameSize = Math.round(7 * scale);
  const lengthSize = Math.round(8 * scale);

  return (
    <button
      onClick={onClick}
      className={cn(
        "relative flex flex-col rounded transition-all duration-200",
        // Reduced hover effect on mobile for better touch experience
        isMobile
          ? "active:scale-105 active:shadow-lg active:z-50"
          : "hover:scale-150 hover:shadow-xl hover:z-50",
        "cursor-pointer border border-white/10"
      )}
      style={{
        backgroundColor,
        width: `${size}px`,
        height: `${size}px`,
        padding: `${Math.round(6 * scale)}px`,
      }}
    >
      {/* Length constraint - top right */}
      <div
        className={cn(
          "absolute font-medium",
          muted ? "text-gray-500" : "text-white opacity-90"
        )}
        style={{
          top: `${Math.round(2 * scale)}px`,
          right: `${Math.round(4 * scale)}px`,
          fontSize: `${lengthSize}px`,
        }}
      >
        {resource.naming.length}
      </div>

      {/* Azure Service Icon - top left */}
      <div
        className="absolute flex items-center justify-center"
        style={{
          top: `${Math.round(2 * scale)}px`,
          left: `${Math.round(4 * scale)}px`,
          width: `${iconSize}px`,
          height: `${iconSize}px`,
        }}
      >
        {!iconError ? (
          <Image
            src={resource.icon}
            alt=""
            width={iconSize}
            height={iconSize}
            className={cn(
              "object-contain",
              muted && "opacity-50 grayscale"
            )}
            onError={() => setIconError(true)}
            unoptimized
          />
        ) : (
          <div
            className={cn(
              "rounded-sm",
              muted ? "bg-gray-400/50" : "bg-white/30"
            )}
            style={{
              width: `${Math.round(12 * scale)}px`,
              height: `${Math.round(12 * scale)}px`,
            }}
          />
        )}
      </div>

      {/* Prefix - center, large */}
      <div
        className="flex-1 flex items-center justify-center"
        style={{ marginTop: `${Math.round(8 * scale)}px` }}
      >
        <span
          className={cn(
            "font-bold leading-none",
            textColorClass
          )}
          style={{ fontSize: `${prefixSize}px` }}
        >
          {resource.prefix}
        </span>
      </div>

      {/* Name - bottom */}
      <div style={{ paddingBottom: `${Math.round(2 * scale)}px` }}>
        <p
          className={cn(
            "font-medium leading-tight line-clamp-2 text-center opacity-90",
            textColorClass
          )}
          style={{ fontSize: `${nameSize}px` }}
        >
          {resource.name.toLowerCase()}
        </p>
      </div>
    </button>
  );
}
