import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { CloudResourceDetail } from "@/components/resource-detail/cloud-resource-detail";
import { ResourceJsonLd, generateKeywords, BreadcrumbJsonLd } from "@/components/seo";
import { getResourceBySlug, getAllSlugs } from "@/lib/cloud-resources";
import { getCategoryConfig } from "@/types/resource";

const BASE_URL = "https://cloudatlas.bitsummit.com";

interface GcpResourcePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllSlugs("gcp");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: GcpResourcePageProps): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResourceBySlug(slug, "gcp");

  if (!resource) {
    return {
      title: "Resource Not Found | Cloud Atlas",
    };
  }

  const categoryConfig = getCategoryConfig(resource.category);
  const keywords = generateKeywords(resource);
  const canonicalUrl = `${BASE_URL}/gcp/${resource.id}`;

  // Generate rich description (150-160 chars)
  const baseDescription = resource.description;
  const richDescription = baseDescription.length > 155
    ? `${baseDescription.substring(0, 152)}...`
    : baseDescription;

  return {
    title: `${resource.name} - GCP | Cloud Atlas`,
    description: richDescription,
    keywords: keywords,
    openGraph: {
      title: `${resource.name} | Google Cloud Service`,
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

export default async function GcpResourcePage({ params }: GcpResourcePageProps) {
  const { slug } = await params;
  const resource = getResourceBySlug(slug, "gcp");

  if (!resource) {
    notFound();
  }

  const canonicalUrl = `${BASE_URL}/gcp/${resource.id}`;

  const breadcrumbItems = [
    { name: "Home", url: BASE_URL },
    { name: "GCP", url: `${BASE_URL}/?cloud=gcp` },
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
