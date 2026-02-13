import { AzureResource, AwsResource, GcpResource, CloudResource, CloudProvider, Category } from "@/types/resource";
import azureResourcesData from "@/data/resources.json";
import awsResourcesData from "@/data/aws-resources.json";
import gcpResourcesData from "@/data/gcp-resources.json";

// Category order for consistent grid display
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
  "security",
  "business-apps",
];

// Sort resources by category order
function sortByCategory<T extends { category: Category }>(resources: T[]): T[] {
  return [...resources].sort((a, b) => {
    const aIndex = categoryOrder.indexOf(a.category);
    const bIndex = categoryOrder.indexOf(b.category);
    // If category not found, put at end
    const aOrder = aIndex === -1 ? categoryOrder.length : aIndex;
    const bOrder = bIndex === -1 ? categoryOrder.length : bIndex;
    return aOrder - bOrder;
  });
}

// Add cloudProvider to Azure resources (for backward compatibility)
const azureResources: AzureResource[] = (azureResourcesData as Omit<AzureResource, "cloudProvider">[]).map(r => ({
  ...r,
  cloudProvider: "azure" as const,
}));

const awsResources: AwsResource[] = sortByCategory(awsResourcesData as AwsResource[]);
const gcpResources: GcpResource[] = sortByCategory(gcpResourcesData as GcpResource[]);

// Get all resources for a specific cloud provider
export function getAllResources(cloudProvider: CloudProvider): CloudResource[] {
  if (cloudProvider === "azure") {
    return azureResources;
  }
  if (cloudProvider === "gcp") {
    return gcpResources;
  }
  return awsResources;
}

// Get a resource by its slug/id for a specific cloud provider
export function getResourceBySlug(slug: string, cloudProvider: CloudProvider): CloudResource | undefined {
  const resources = getAllResources(cloudProvider);
  return resources.find((r) => r.id === slug);
}

// Get resources by category for a specific cloud provider
export function getResourcesByCategory(category: Category, cloudProvider: CloudProvider): CloudResource[] {
  const resources = getAllResources(cloudProvider);
  return resources.filter((r) => r.category === category);
}

// Search resources for a specific cloud provider
export function searchResources(query: string, cloudProvider: CloudProvider): CloudResource[] {
  const lowerQuery = query.toLowerCase();
  const resources = getAllResources(cloudProvider);
  return resources.filter(
    (r) =>
      r.name.toLowerCase().includes(lowerQuery) ||
      r.prefix.toLowerCase().includes(lowerQuery) ||
      r.description.toLowerCase().includes(lowerQuery)
  );
}

// Get all slugs for a specific cloud provider (for Next.js dynamic routing)
export function getAllSlugs(cloudProvider: CloudProvider): string[] {
  const resources = getAllResources(cloudProvider);
  return resources.map((r) => r.id);
}

// Grid position mapping for the periodic table layout
export interface GridPosition {
  row: number;
  col: number;
}

export function getResourceGridPositions(cloudProvider: CloudProvider): Map<string, GridPosition> {
  const positions = new Map<string, GridPosition>();
  const resources = getAllResources(cloudProvider);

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

// Type guards
export function isAzureResource(resource: CloudResource): resource is AzureResource {
  return resource.cloudProvider === "azure";
}

export function isAwsResource(resource: CloudResource): resource is AwsResource {
  return resource.cloudProvider === "aws";
}

export function isGcpResource(resource: CloudResource): resource is GcpResource {
  return resource.cloudProvider === "gcp";
}
