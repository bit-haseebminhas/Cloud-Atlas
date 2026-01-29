import { CloudResource, getCategoryConfig } from "@/types/resource";

interface ResourceJsonLdProps {
  resource: CloudResource;
  url: string;
}

function generateKeywords(resource: CloudResource): string[] {
  const baseKeywords = [
    resource.name,
    resource.prefix,
    resource.cloudProvider === "azure" ? "Azure" : "AWS",
    resource.cloudProvider === "azure" ? "Microsoft Azure" : "Amazon Web Services",
    "cloud",
    "infrastructure",
    "cloud service",
  ];

  if (resource.cloudProvider === "azure") {
    baseKeywords.push("Terraform", "Bicep", "ARM template", "Azure Resource Manager");
  } else {
    baseKeywords.push("Terraform", "CloudFormation", "CDK", "AWS CDK");
  }

  const categoryConfig = getCategoryConfig(resource.category);
  baseKeywords.push(categoryConfig.name);

  return baseKeywords;
}

export function ResourceJsonLd({ resource, url }: ResourceJsonLdProps) {
  const cloudProviderName = resource.cloudProvider === "azure"
    ? "Microsoft Azure"
    : "Amazon Web Services";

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
