import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { CloudResourceDetail } from "@/components/resource-detail/cloud-resource-detail";
import { ResourceJsonLd, generateKeywords, BreadcrumbJsonLd } from "@/components/seo";
import { getResourceBySlug, getAllSlugs } from "@/lib/cloud-resources";
import { getCategoryConfig } from "@/types/resource";

const BASE_URL = "https://cloudatlas.bitsummit.com";

interface AzureResourcePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllSlugs("azure");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: AzureResourcePageProps): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResourceBySlug(slug, "azure");

  if (!resource) {
    return {
      title: "Resource Not Found | Cloud Atlas",
    };
  }

  const categoryConfig = getCategoryConfig(resource.category);
  const keywords = generateKeywords(resource);
  const canonicalUrl = `${BASE_URL}/azure/${resource.id}`;

  // Generate rich description (150-160 chars)
  const baseDescription = resource.description;
  const richDescription = baseDescription.length > 155
    ? `${baseDescription.substring(0, 152)}...`
    : baseDescription;

  return {
    title: `${resource.name} - Azure | Cloud Atlas`,
    description: richDescription,
    keywords: keywords,
    openGraph: {
      title: `${resource.name} | Azure Cloud Service`,
      description: resource.description,
      type: "article",
      url: canonicalUrl,
      siteName: "Cloud Atlas | BITSUMMIT",
    },
    twitter: {
      card: "summary_large_image",
      title: `${resource.name} | Cloud Atlas`,
      description: resource.description.substring(0, 120),
    },
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    other: {
      "article:section": categoryConfig.name,
    },
  };
}

export default async function AzureResourcePage({ params }: AzureResourcePageProps) {
  const { slug } = await params;
  const resource = getResourceBySlug(slug, "azure");

  if (!resource) {
    notFound();
  }

  const canonicalUrl = `${BASE_URL}/azure/${resource.id}`;

  const breadcrumbItems = [
    { name: "Home", url: BASE_URL },
    { name: "Azure", url: `${BASE_URL}/?cloud=azure` },
    { name: resource.name, url: canonicalUrl },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <ResourceJsonLd resource={resource} url={canonicalUrl} />
      <BreadcrumbJsonLd items={breadcrumbItems} />
      <Header />
      <main className="flex-1">
        <CloudResourceDetail resource={resource} />
      </main>
    </div>
  );
}
