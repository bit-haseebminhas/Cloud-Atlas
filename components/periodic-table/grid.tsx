"use client";

import { useMemo, useState } from "react";
import { AzureResource, Category, CATEGORIES } from "@/types/resource";
import { ResourceCard } from "./resource-card";
import { Toolbar } from "./toolbar";
import { DetailSheet } from "@/components/resource-detail/detail-sheet";

interface PeriodicTableGridProps {
  resources: AzureResource[];
}

export function PeriodicTableGrid({ resources }: PeriodicTableGridProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedResource, setSelectedResource] = useState<AzureResource | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);

  // Calculate card size based on zoom
  const baseCardSize = 72;
  const cardSize = Math.round(baseCardSize * zoomLevel);

  // Filter only by search query - we show all resources but mute non-matching categories
  const filteredResources = useMemo(() => {
    if (searchQuery === "") return resources;

    return resources.filter((resource) => {
      return (
        resource.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resource.prefix.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resource.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    });
  }, [resources, searchQuery]);

  const handleCategoryClick = (categoryId: Category) => {
    // Toggle: if already selected, deselect (show all); otherwise select this one
    if (selectedCategory === categoryId) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(categoryId);
    }
  };

  // Check if a resource should be muted (grayed out)
  const isResourceMuted = (resource: AzureResource) => {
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

      <div className="flex gap-4" data-grid="azure-atlas">
        {/* Main Grid */}
        <div className="flex-1">
          <div
            className="grid gap-1"
            style={{
              gridTemplateColumns: `repeat(auto-fill, minmax(${cardSize}px, ${cardSize}px))`,
              justifyContent: "start",
            }}
          >
            {filteredResources.map((resource) => (
              <ResourceCard
                key={resource.id}
                resource={resource}
                muted={isResourceMuted(resource)}
                size={cardSize}
                onClick={() => setSelectedResource(resource)}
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

        {/* Category Legend - Right Side */}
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
