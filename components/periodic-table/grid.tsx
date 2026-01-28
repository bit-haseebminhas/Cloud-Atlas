"use client";

import { useMemo, useState, useEffect } from "react";
import { AzureResource, Category, CATEGORIES } from "@/types/resource";
import { ResourceCard } from "./resource-card";
import { Toolbar } from "./toolbar";
import { DetailSheet } from "@/components/resource-detail/detail-sheet";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

interface PeriodicTableGridProps {
  resources: AzureResource[];
}

export function PeriodicTableGrid({ resources }: PeriodicTableGridProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedResource, setSelectedResource] = useState<AzureResource | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile viewport
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Calculate card size based on zoom and screen size
  const baseCardSize = isMobile ? 64 : 72;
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
  const isResourceMuted = (resource: AzureResource) => {
    if (isMobile) return false; // Mobile uses filtering, not muting
    if (selectedCategory === null) return false;
    return resource.category !== selectedCategory;
  };

  return (
    <div className="space-y-4">
      <Toolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        zoomLevel={zoomLevel}
        onZoomChange={setZoomLevel}
      />

      {/* Mobile Category Selector - Horizontal Scrollable */}
      <div className="lg:hidden">
        <ScrollArea className="w-full whitespace-nowrap">
          <div className="flex gap-2 pb-2">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`
                inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium
                transition-all duration-200 shrink-0
                ${selectedCategory === null
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted hover:bg-muted/80"
                }
              `}
            >
              All
            </button>
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  onClick={() => handleCategoryClick(category.id)}
                  className={`
                    inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium
                    transition-all duration-200 shrink-0
                    ${isSelected
                      ? "text-white"
                      : "bg-muted hover:bg-muted/80"
                    }
                  `}
                  style={isSelected ? { backgroundColor: category.color } : {}}
                >
                  <div
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: category.color }}
                  />
                  {category.name}
                </button>
              );
            })}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </div>

      <div className="flex gap-4" data-grid="azure-atlas">
        {/* Main Grid */}
        <div className="flex-1 min-w-0">
          <div
            className="grid gap-1"
            style={{
              gridTemplateColumns: `repeat(auto-fill, minmax(${cardSize}px, ${cardSize}px))`,
              justifyContent: isMobile ? "center" : "start",
            }}
          >
            {filteredResources.map((resource) => (
              <ResourceCard
                key={resource.id}
                resource={resource}
                muted={isResourceMuted(resource)}
                size={cardSize}
                onClick={() => setSelectedResource(resource)}
                isMobile={isMobile}
              />
            ))}
          </div>

          {filteredResources.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                No resources found matching your criteria.
              </p>
            </div>
          )}
        </div>

        {/* Category Legend - Right Side (Desktop only) */}
        <div className="hidden lg:block w-48 shrink-0">
          <div className="sticky top-4 space-y-1.5">
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category.id;
              const isAnySelected = selectedCategory !== null;
              return (
                <button
                  key={category.id}
                  onClick={() => handleCategoryClick(category.id)}
                  className={`
                    flex items-center gap-2 w-full text-left px-2 py-1 rounded text-sm
                    transition-all duration-200 hover:bg-muted/50
                    ${isAnySelected && !isSelected ? "opacity-50" : "opacity-100"}
                  `}
                >
                  <span className="truncate flex-1 text-right">{category.name}</span>
                  <div
                    className="w-4 h-4 rounded shrink-0"
                    style={{ backgroundColor: category.color }}
                  />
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
