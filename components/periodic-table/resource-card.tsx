"use client";

import { AzureResource, getCategoryConfig } from "@/types/resource";
import { cn } from "@/lib/utils";

interface ResourceCardProps {
  resource: AzureResource;
  onClick?: () => void;
}

export function ResourceCard({ resource, onClick }: ResourceCardProps) {
  const category = getCategoryConfig(resource.category);

  return (
    <button
      onClick={onClick}
      className={cn(
        "relative flex flex-col p-1.5 rounded transition-all duration-150",
        "hover:scale-105 hover:shadow-lg hover:z-10",
        "cursor-pointer border border-white/10",
        "w-[72px] h-[72px]"
      )}
      style={{ backgroundColor: category.color }}
    >
      {/* Length constraint - top right */}
      <div className="absolute top-0.5 right-1 text-[8px] opacity-90 font-medium text-white">
        {resource.naming.length}
      </div>

      {/* Icon placeholder - top left */}
      <div className="absolute top-0.5 left-1 w-3.5 h-3.5 flex items-center justify-center">
        <div className="w-3 h-3 bg-white/30 rounded-sm" />
      </div>

      {/* Prefix - center, large */}
      <div className="flex-1 flex items-center justify-center mt-2">
        <span
          className={cn(
            "text-base font-bold leading-none",
            category.textClass
          )}
        >
          {resource.prefix}
        </span>
      </div>

      {/* Name - bottom */}
      <div className="mt-auto pb-0.5">
        <p
          className={cn(
            "text-[7px] font-medium leading-tight line-clamp-2 text-center",
            category.textClass,
            "opacity-90"
          )}
        >
          {resource.name.toLowerCase()}
        </p>
      </div>
    </button>
  );
}
