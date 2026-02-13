import { CloudResource, getCategoryConfig } from "@/types/resource";

interface ResourceJsonLdProps {
  resource: CloudResource;
  url: string;
}

function generateKeywords(resource: CloudResource): string[] {
  const cloudNames: Record<string, [string, string]> = {
    azure: ["Azure", "Microsoft Azure"],
    aws: ["AWS", "Amazon Web Services"],
    gcp: ["GCP", "Google Cloud Platform"],
  };
  const [shortName, fullName] = cloudNames[resource.cloudProvider] || ["Cloud", "Cloud"];

  const baseKeywords = [
    resource.name,
    resource.prefix,
    shortName,
    fullName,
    "cloud",
    "infrastructure",
    "cloud service",
  ];

  if (resource.cloudProvider === "azure") {
    baseKeywords.push("Terraform", "Bicep", "ARM template", "Azure Resource Manager");
  } else if (resource.cloudProvider === "gcp") {
    baseKeywords.push("Terraform", "Deployment Manager", "gcloud", "Google Cloud");
  } else {
    baseKeywords.push("Terraform", "CloudFormation", "CDK", "AWS CDK");
  }

  const categoryConfig = getCategoryConfig(resource.category);
  baseKeywords.push(categoryConfig.name);

  return baseKeywords;
}

export function ResourceJsonLd({ resource, url }: ResourceJsonLdProps) {
  const cloudProviderNames: Record<string, string> = {
    azure: "Microsoft Azure",
    aws: "Amazon Web Services",
    gcp: "Google Cloud Platform",
  };
  const cloudProviderName = cloudProviderNames[resource.cloudProvider] || "Cloud";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "name": resource.name,
    "headline": `${resource.name} - ${cloudProviderName} Cloud Service`,
    "description": resource.description,
    "url": url,
    "author": {
      "@type": "Organization",
      "name": "BITSUMMIT",
      "url": "https://www.bitsummit.com"
    },
    "publisher": {
      "@type": "Organization",
      "name": "BITSUMMIT",
      "url": "https://www.bitsummit.com"
    },
    "about": {
      "@type": "SoftwareApplication",
      "name": resource.name,
      "applicationCategory": "Cloud Service",
      "operatingSystem": cloudProviderName
    },
    "keywords": generateKeywords(resource).join(", "),
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": url
    }
  };

  // JSON-LD structured data for SEO - content is generated from trusted internal data sources only
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export { generateKeywords };
