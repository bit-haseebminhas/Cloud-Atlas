import { MetadataRoute } from "next";
import { getAllResources } from "@/lib/cloud-resources";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://cloudatlas.bitsummit.com";

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];

  // Azure resource pages
  const azureResources: MetadataRoute.Sitemap = getAllResources("azure").map(
    (resource) => ({
      url: `${baseUrl}/azure/${resource.id}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })
  );

  // AWS resource pages
  const awsResources: MetadataRoute.Sitemap = getAllResources("aws").map(
    (resource) => ({
      url: `${baseUrl}/aws/${resource.id}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })
  );

  // GCP resource pages
  const gcpResources: MetadataRoute.Sitemap = getAllResources("gcp").map(
    (resource) => ({
      url: `${baseUrl}/gcp/${resource.id}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })
  );

  return [...staticPages, ...azureResources, ...awsResources, ...gcpResources];
}
