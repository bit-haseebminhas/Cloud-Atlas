"use client";

import { CloudResource, getCategoryConfig } from "@/types/resource";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useState } from "react";

interface ResourceCardProps {
  resource: CloudResource;
  muted?: boolean;
  size?: number;
  onClick?: () => void;
  isMobile?: boolean;
  index?: number;
}

// Helper to get the naming length display
function getNamingLength(resource: CloudResource): string {
  return resource.naming.length;
}

// Get a slightly darker shade of a color for gradient
function getDarkerShade(hexColor: string): string {
  const hex = hexColor.replace('#', '');
  const r = Math.max(0, parseInt(hex.slice(0, 2), 16) - 30);
  const g = Math.max(0, parseInt(hex.slice(2, 4), 16) - 30);
  const b = Math.max(0, parseInt(hex.slice(4, 6), 16) - 30);
  return `rgb(${r}, ${g}, ${b})`;
}

export function ResourceCard({
  resource,
  muted = false,
  size = 80,
  onClick,
  isMobile = false,
  index = 0
}: ResourceCardProps) {
  const category = getCategoryConfig(resource.category);
  const [iconError, setIconError] = useState(false);

  // Muted color (gray) for when category filter is active and this card doesn't match
  const backgroundColor = muted ? "#6b7280" : category.color;
  const gradientColor = muted ? "#4b5563" : getDarkerShade(category.color);
  const glowColor = muted ? "rgba(107, 114, 128, 0.3)" : `${category.color}50`;

  // Calculate scale factor based on size (wireframe uses 80px base)
  const scale = size / 80;
  const iconSize = Math.round(16 * scale);
  const prefixSize = Math.round(18 * scale);
  const nameSize = Math.round(8 * scale);
  const lengthSize = Math.round(9 * scale);
  const accentHeight = Math.round(2 * scale);

  // Stagger animation delay based on index
  const animationDelay = Math.min(index * 15, 500); // Cap at 500ms

  return (
    <button
      onClick={onClick}
      className={cn(
        "relative flex flex-col rounded-[10px] overflow-hidden",
        "transition-all duration-300 cubic-bezier(0.34, 1.56, 0.64, 1)",
        "cursor-pointer",
        "border border-black/10 dark:border-white/15",
        // Refined hover effect - anchored scale with translate (115% like wireframe)
        isMobile
          ? "active:scale-105 active:z-50"
          : "hover:scale-[1.15] hover:-translate-y-1 hover:z-10 hover:border-black/20 dark:hover:border-white/30",
        // Animation on mount
        "animate-card-appear"
      )}
      style={{
        background: `linear-gradient(135deg, ${backgroundColor} 0%, ${gradientColor} 100%)`,
        width: `${size}px`,
        height: `${size}px`,
        padding: `${Math.round(8 * scale)}px`,
        animationDelay: `${animationDelay}ms`,
        // Glow on hover via CSS variable
        ["--glow-color" as string]: glowColor,
        boxShadow: "0 2px 8px -2px rgba(0, 0, 0, 0.2)",
      }}
      onMouseEnter={(e) => {
        if (!isMobile && !muted) {
          e.currentTarget.style.boxShadow = `0 12px 28px -4px ${glowColor}`;
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "0 2px 8px -2px rgba(0, 0, 0, 0.2)";
      }}
    >
      {/* Top accent bar */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{
          height: `${accentHeight}px`,
          background: muted
            ? "rgba(255, 255, 255, 0.1)"
            : "rgba(255, 255, 255, 0.25)",
        }}
      />

      {/* Length constraint - top right */}
      <div
        className={cn(
          "absolute font-mono opacity-80",
          muted ? "text-gray-500" : "text-white"
        )}
        style={{
          top: `${Math.round(8 * scale)}px`,
          right: `${Math.round(8 * scale)}px`,
          fontSize: `${lengthSize}px`,
        }}
      >
        {getNamingLength(resource)}
      </div>

      {/* Service Icon - top left */}
      <div
        className="absolute flex items-center justify-center"
        style={{
          top: `${Math.round(8 * scale)}px`,
          left: `${Math.round(8 * scale)}px`,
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
              "object-contain drop-shadow-sm",
              muted && "opacity-40 grayscale"
            )}
            onError={() => setIconError(true)}
            unoptimized
          />
        ) : (
          <div
            className={cn(
              "rounded",
              muted ? "bg-gray-500/30" : "bg-white/20"
            )}
            style={{
              width: `${iconSize}px`,
              height: `${iconSize}px`,
            }}
          />
        )}
      </div>

      {/* Prefix - center, large */}
      <div
        className="flex-1 flex items-center justify-center"
      >
        <span
          className={cn(
            "font-bold leading-none font-display",
            muted ? "text-gray-300" : "text-white"
          )}
          style={{
            fontSize: `${prefixSize}px`,
            letterSpacing: "-0.02em"
          }}
        >
          {resource.prefix}
        </span>
      </div>

      {/* Name - bottom */}
      <div>
        <p
          className={cn(
            "leading-[1.2] line-clamp-2 text-center",
            muted ? "text-gray-400/70" : "text-white/90"
          )}
          style={{ fontSize: `${nameSize}px` }}
        >
          {resource.name.toLowerCase()}
        </p>
      </div>
    </button>
  );
}
