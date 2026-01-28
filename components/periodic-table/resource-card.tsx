"use client";

import { AzureResource, getCategoryConfig } from "@/types/resource";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface ResourceCardProps {
  resource: AzureResource;
  onClick?: () => void;
}

export function ResourceCard({ resource, onClick }: ResourceCardProps) {
  const category = getCategoryConfig(resource.category);

  return (
    <Link
      href={`/resource/${resource.id}`}
      onClick={onClick}
      className={cn(
        "group relative flex flex-col p-2 rounded-lg transition-all duration-200",
        "hover:scale-105 hover:shadow-lg hover:z-10",
        "cursor-pointer border border-transparent hover:border-white/20",
        "min-w-[90px] min-h-[100px]"
      )}
      style={{ backgroundColor: category.color }}
    >
      {/* Length constraint - top right */}
      <div className="absolute top-1 right-1 text-[10px] opacity-80 font-medium text-white">
        {resource.naming.length}
      </div>

      {/* Icon placeholder - top left */}
      <div className="absolute top-1 left-1 w-5 h-5 flex items-center justify-center">
        <div className="w-4 h-4 bg-white/20 rounded" />
      </div>

      {/* Prefix - center, large */}
      <div className="flex-1 flex items-center justify-center mt-4">
        <span
          className={cn(
            "text-lg font-bold leading-tight",
            category.textClass
          )}
        >
          {resource.prefix}
        </span>
      </div>

      {/* Name - bottom */}
      <div className="mt-auto">
        <p
          className={cn(
            "text-[9px] font-medium leading-tight line-clamp-2 text-center",
            category.textClass,
            "opacity-90"
          )}
        >
          {resource.name.toLowerCase()}
        </p>
      </div>
    </Link>
  );
}
