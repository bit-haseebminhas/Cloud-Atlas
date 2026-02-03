"use client";

import { useMemo, useState, useEffect, useRef } from "react";
import { CloudResource, CloudProvider, Category, CATEGORIES } from "@/types/resource";
import { ResourceCard } from "./resource-card";
import { Toolbar } from "./toolbar";
import { DetailSheet } from "@/components/resource-detail/detail-sheet";
import { getAllResources } from "@/lib/cloud-resources";
import { Search } from "lucide-react";

interface PeriodicTableGridProps {
  cloudProvider: CloudProvider;
  onCloudChange: (cloud: CloudProvider) => void;
}

export function PeriodicTableGrid({ cloudProvider, onCloudChange }: PeriodicTableGridProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedResource, setSelectedResource] = useState<CloudResource | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isMobile, setIsMobile] = useState(false);
  const prevCloudRef = useRef(cloudProvider);

  // Get resources for the current cloud provider
  const resources = useMemo(() => getAllResources(cloudProvider), [cloudProvider]);

  // Calculate category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    resources.forEach((resource) => {
      counts[resource.category] = (counts[resource.category] || 0) + 1;
    });
    return counts;
  }, [resources]);

  // Clear selection when switching clouds
  useEffect(() => {
    if (prevCloudRef.current !== cloudProvider) {
      setSelectedResource(null);
      setSelectedCategory(null);
      setSearchQuery("");
      prevCloudRef.current = cloudProvider;
    }
  }, [cloudProvider]);

  // Detect mobile viewport
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Calculate card size based on zoom and screen size (wireframe uses 80px)
  const baseCardSize = isMobile ? 64 : 80;
  const cardSize = Math.round(baseCardSize * zoomLevel);

  // Filter by search query and category (on mobile, category filters completely)
  const filteredResources = useMemo(() => {
    let filtered = resources;

    // Apply search filter
    if (searchQuery !== "") {
      filtered = filtered.filter((resource) => {
        return (
          resource.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          resource.prefix.toLowerCase().includes(searchQuery.toLowerCase()) ||
          resource.description.toLowerCase().includes(searchQuery.toLowerCase())
        );
      });
    }

    // On mobile, filter by category completely (don't show grayed out)
    if (isMobile && selectedCategory !== null) {
      filtered = filtered.filter((resource) => resource.category === selectedCategory);
    }

    return filtered;
  }, [resources, searchQuery, isMobile, selectedCategory]);

  const handleCategoryClick = (categoryId: Category) => {
    // Toggle: if already selected, deselect (show all); otherwise select this one
    if (selectedCategory === categoryId) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(categoryId);
    }
  };

  // Check if a resource should be muted (grayed out) - only on desktop
  // On mobile, we filter instead of muting
  const isResourceMuted = (resource: CloudResource) => {
    if (isMobile) return false; // Mobile uses filtering, not muting
    if (selectedCategory === null) return false;
    return resource.category !== selectedCategory;
  };

  return (
    <div className="space-y-4" style={{ width: "100%" }}>
      <Toolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        zoomLevel={zoomLevel}
        onZoomChange={setZoomLevel}
        cloudProvider={cloudProvider}
      />

      {/* Mobile Category Selector - Pill style */}
      <div className="lg:hidden">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`
              inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium
              transition-all duration-300
              ${selectedCategory === null
                ? "bg-primary text-primary-foreground shadow-md"
                : "bg-muted/60 hover:bg-muted text-muted-foreground hover:text-foreground"
              }
            `}
          >
            All
            <span className="text-[10px] opacity-70">({resources.length})</span>
          </button>
          {CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category.id;
            const count = categoryCounts[category.id] || 0;
            if (count === 0) return null;
            return (
              <button
                key={category.id}
                onClick={() => handleCategoryClick(category.id)}
                className={`
                  inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium
                  transition-all duration-300
                  ${isSelected
                    ? "text-white shadow-md"
                    : "bg-muted/60 hover:bg-muted text-muted-foreground hover:text-foreground"
                  }
                `}
                style={isSelected ? {
                  backgroundColor: category.color,
                  boxShadow: `0 4px 12px ${category.color}40`
                } : {}}
              >
                <div
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: category.color }}
                />
                {category.name}
                <span className="text-[10px] opacity-70">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ display: "flex", gap: "2rem" }} data-grid="azure-atlas">
        {/* Main Grid Container - takes all available space */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Grid container with subtle background */}
          <div className="rounded-2xl bg-black/[0.02] dark:bg-white/[0.02] p-6 border border-black/[0.05] dark:border-white/[0.05]">
            <div
              style={{
                display: "grid",
                gridTemplateColumns: `repeat(auto-fill, minmax(${cardSize}px, 1fr))`,
                gap: "8px",
              }}
            >
              {filteredResources.map((resource, index) => (
                <ResourceCard
                  key={resource.id}
                  resource={resource}
                  muted={isResourceMuted(resource)}
                  size={cardSize}
                  onClick={() => setSelectedResource(resource)}
                  isMobile={isMobile}
                  index={index}
                />
              ))}
            </div>

            {filteredResources.length === 0 && (
              <div className="text-center py-16">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-muted/50 mb-4">
                  <Search className="w-6 h-6 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground font-medium">
                  No resources found matching your criteria.
                </p>
                <p className="text-sm text-muted-foreground/70 mt-1">
                  Try adjusting your search or filters.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Category Legend - Right Side (Desktop only) */}
        <div className="hidden lg:block" style={{ width: "200px", flexShrink: 0 }}>
          <div className="sticky top-20 space-y-1.5">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-[0.1em] mb-4">
              Categories
            </p>
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category.id;
              const isAnySelected = selectedCategory !== null;
              const count = categoryCounts[category.id] || 0;
              if (count === 0) return null;

              return (
                <button
                  key={category.id}
                  onClick={() => handleCategoryClick(category.id)}
                  className={`
                    flex items-center gap-2.5 w-full text-left px-3 py-2 rounded-[10px] text-[13px]
                    transition-all duration-200 group
                    bg-black/[0.02] dark:bg-white/[0.02]
                    ${isSelected
                      ? "border border-current"
                      : "border border-transparent hover:bg-black/[0.05] dark:hover:bg-white/[0.05] hover:border-black/10 dark:hover:border-white/10"
                    }
                    ${isAnySelected && !isSelected ? "opacity-50" : "opacity-100"}
                  `}
                  style={isSelected ? {
                    borderColor: category.color,
                    boxShadow: `0 0 16px ${category.color}33`
                  } : {}}
                >
                  <div
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: category.color }}
                  />
                  <span className={`
                    truncate flex-1 font-medium
                    ${isSelected ? "text-foreground" : "text-muted-foreground"}
                  `}>
                    {category.name}
                  </span>
                  <span className="text-[11px] font-mono text-muted-foreground bg-black/[0.05] dark:bg-white/[0.05] px-1.5 py-0.5 rounded-md">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Detail Sheet */}
      <DetailSheet
        resource={selectedResource}
        open={!!selectedResource}
        onClose={() => setSelectedResource(null)}
      />
    </div>
  );
}
