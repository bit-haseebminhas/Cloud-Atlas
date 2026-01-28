"use client";

import { useMemo, useState } from "react";
import { AzureResource, Category, CATEGORIES, getCategoryConfig } from "@/types/resource";
import { ResourceCard } from "./resource-card";
import { Toolbar } from "./toolbar";
import { DetailSheet } from "@/components/resource-detail/detail-sheet";

interface PeriodicTableGridProps {
  resources: AzureResource[];
}

export function PeriodicTableGrid({ resources }: PeriodicTableGridProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<Category[]>(
    CATEGORIES.map((c) => c.id)
  );
  const [selectedResource, setSelectedResource] = useState<AzureResource | null>(null);

  const filteredResources = useMemo(() => {
    return resources.filter((resource) => {
      // Filter by search query
      const matchesSearch =
        searchQuery === "" ||
        resource.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resource.prefix.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resource.description.toLowerCase().includes(searchQuery.toLowerCase());

      // Filter by category
      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(resource.category);

      return matchesSearch && matchesCategory;
    });
  }, [resources, searchQuery, selectedCategories]);

  const handleCategoryToggle = (categoryId: Category) => {
    if (selectedCategories.includes(categoryId)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== categoryId));
    } else {
      setSelectedCategories([...selectedCategories, categoryId]);
    }
  };

  return (
    <div className="space-y-4">
      <Toolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategories={selectedCategories}
        onCategoriesChange={setSelectedCategories}
      />

      <div className="flex gap-4">
        {/* Main Grid */}
        <div className="flex-1">
          <div
            className="grid gap-1 justify-center"
            style={{
              gridTemplateColumns: "repeat(auto-fill, 72px)",
            }}
          >
            {filteredResources.map((resource) => (
              <ResourceCard
                key={resource.id}
                resource={resource}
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
        <div className="hidden lg:block w-40 shrink-0">
          <div className="sticky top-4 space-y-1">
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategories.includes(category.id);
              return (
                <button
                  key={category.id}
                  onClick={() => handleCategoryToggle(category.id)}
                  className={`
                    flex items-center gap-2 w-full text-left px-2 py-1 rounded text-sm
                    transition-opacity hover:opacity-80
                    ${!isSelected ? "opacity-40" : ""}
                  `}
                >
                  <div
                    className="w-4 h-4 rounded-sm shrink-0"
                    style={{ backgroundColor: category.color }}
                  />
                  <span className="truncate">{category.name}</span>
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
