import { redirect, notFound } from "next/navigation";
import { Metadata } from "next";
import { getResourceBySlug as getAzureResource, getAllSlugs as getAzureSlugs } from "@/lib/resources";
import { getResourceBySlug, getAllSlugs } from "@/lib/cloud-resources";

interface ResourcePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  // Generate params for both Azure and AWS resources for backward compatibility
  const azureSlugs = getAzureSlugs();
  const awsSlugs = getAllSlugs("aws");
  const allSlugs = [...new Set([...azureSlugs, ...awsSlugs])];
  return allSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ResourcePageProps): Promise<Metadata> {
  const { slug } = await params;

  // Check Azure first (existing behavior)
  const azureResource = getAzureResource(slug);
  if (azureResource) {
    return {
      title: `${azureResource.name} | Cloud Atlas | BITSUMMIT`,
      description: azureResource.description.substring(0, 160),
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  // Check AWS
  const awsResource = getResourceBySlug(slug, "aws");
  if (awsResource) {
    return {
      title: `${awsResource.name} | Cloud Atlas | BITSUMMIT`,
      description: awsResource.description.substring(0, 160),
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  return {
    title: "Resource Not Found | Cloud Atlas",
  };
}

export default async function ResourcePage({ params }: ResourcePageProps) {
  const { slug } = await params;

  // Check Azure first (backward compatibility - most existing links are Azure)
  const azureResource = getAzureResource(slug);
  if (azureResource) {
    redirect(`/azure/${slug}`);
  }

  // Check AWS
  const awsResource = getResourceBySlug(slug, "aws");
  if (awsResource) {
    redirect(`/aws/${slug}`);
  }

  // Resource not found in either provider
  notFound();
}
