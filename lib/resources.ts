import { AzureResource, Category } from "@/types/resource";
import resourcesData from "@/data/resources.json";

const resources: AzureResource[] = resourcesData as AzureResource[];

export function getAllResources(): AzureResource[] {
  return resources;
}

export function getResourceBySlug(slug: string): AzureResource | undefined {
  return resources.find((r) => r.id === slug);
}

export function getResourcesByCategory(category: Category): AzureResource[] {
  return resources.filter((r) => r.category === category);
}

export function searchResources(query: string): AzureResource[] {
  const lowerQuery = query.toLowerCase();
  return resources.filter(
    (r) =>
      r.name.toLowerCase().includes(lowerQuery) ||
      r.prefix.toLowerCase().includes(lowerQuery) ||
      r.description.toLowerCase().includes(lowerQuery)
  );
}

export function getAllSlugs(): string[] {
  return resources.map((r) => r.id);
}

// Grid position mapping for the periodic table layout
// This maps each resource to its position in the grid
export interface GridPosition {
  row: number;
  col: number;
}

export function getResourceGridPositions(): Map<string, GridPosition> {
  const positions = new Map<string, GridPosition>();

  // Group resources by category for organized layout
  const categoryOrder: Category[] = [
    "general",
    "networking",
    "compute-web",
    "containers",
    "databases",
    "storage",
    "ai-ml",
    "analytics-iot",
    "virtual-desktop",
    "dev-tools",
    "integration",
    "migration",
    "management",
  ];

  let currentRow = 0;
  let currentCol = 0;
  const maxCols = 18; // Match original periodic table width

  categoryOrder.forEach((category) => {
    const categoryResources = resources.filter((r) => r.category === category);

    categoryResources.forEach((resource) => {
      positions.set(resource.id, { row: currentRow, col: currentCol });
      currentCol++;
      if (currentCol >= maxCols) {
        currentCol = 0;
        currentRow++;
      }
    });
  });

  return positions;
}
