"use client";

import { useMemo, useState } from "react";
import { AzureResource, Category, CATEGORIES } from "@/types/resource";
import { ResourceCard } from "./resource-card";
import { Toolbar } from "./toolbar";
import { Badge } from "@/components/ui/badge";

interface PeriodicTableGridProps {
  resources: AzureResource[];
}

export function PeriodicTableGrid({ resources }: PeriodicTableGridProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<Category[]>(
    CATEGORIES.map((c) => c.id)
  );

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

  // Group resources by category for display
  const resourcesByCategory = useMemo(() => {
    const grouped = new Map<Category, AzureResource[]>();
    CATEGORIES.forEach((cat) => {
      const categoryResources = filteredResources.filter(
        (r) => r.category === cat.id
      );
      if (categoryResources.length > 0) {
        grouped.set(cat.id, categoryResources);
      }
    });
    return grouped;
  }, [filteredResources]);

  return (
    <div className="space-y-6">
      <Toolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategories={selectedCategories}
        onCategoriesChange={setSelectedCategories}
      />

      {/* Legend */}
      <div className="flex flex-wrap gap-2 justify-center mb-4">
        {CATEGORIES.map((category) => (
          <Badge
            key={category.id}
            variant="secondary"
            className="cursor-pointer hover:opacity-80 transition-opacity"
            style={{
              backgroundColor: category.color,
              color: category.textClass.includes("gray-900") ? "#111" : "#fff",
            }}
            onClick={() => {
              if (selectedCategories.includes(category.id)) {
                setSelectedCategories(
                  selectedCategories.filter((c) => c !== category.id)
                );
              } else {
                setSelectedCategories([...selectedCategories, category.id]);
              }
            }}
          >
            {category.name}
          </Badge>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-9 lg:grid-cols-12 xl:grid-cols-18 gap-2 justify-items-center">
        {filteredResources.map((resource) => (
          <ResourceCard key={resource.id} resource={resource} />
        ))}
      </div>

      {filteredResources.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            No resources found matching your criteria.
          </p>
        </div>
      )}

      <div className="text-center text-sm text-muted-foreground mt-8">
        Showing {filteredResources.length} of {resources.length} Azure resources
      </div>
    </div>
  );
}
