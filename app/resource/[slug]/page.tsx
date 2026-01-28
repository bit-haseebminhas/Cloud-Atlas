import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { ResourceDetail } from "@/components/resource-detail/detail-panel";
import { getResourceBySlug, getAllSlugs } from "@/lib/resources";

interface ResourcePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ResourcePageProps): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResourceBySlug(slug);

  if (!resource) {
    return {
      title: "Resource Not Found | Azure Periodic Table",
    };
  }

  return {
    title: `${resource.name} | Azure Periodic Table | BITSUMMIT`,
    description: resource.description.substring(0, 160),
    openGraph: {
      title: `${resource.name} | Azure Periodic Table`,
      description: resource.description,
    },
  };
}

export default async function ResourcePage({ params }: ResourcePageProps) {
  const { slug } = await params;
  const resource = getResourceBySlug(slug);

  if (!resource) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <ResourceDetail resource={resource} />
      </main>
    </div>
  );
}
