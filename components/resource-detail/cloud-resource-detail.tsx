"use client";

import { useState } from "react";
import {
  CloudResource,
  AzureResource,
  AwsResource,
  getCategoryConfig,
  PrivateEndpointConfig,
  VpcEndpointConfig,
} from "@/types/resource";
import { isAzureResource, isAwsResource } from "@/lib/cloud-resources";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { CodeBlock } from "./code-block";
import { ChatSection } from "./chat-section";
import { ArrowLeft, ExternalLink, Terminal, Calculator } from "lucide-react";
import Link from "next/link";
import { BreadcrumbNav } from "@/components/ui/breadcrumb-nav";

interface CloudResourceDetailProps {
  resource: CloudResource;
}

export function CloudResourceDetail({ resource }: CloudResourceDetailProps) {
  const category = getCategoryConfig(resource.category);
  const isAzure = isAzureResource(resource);
  const cloudName = isAzure ? "Azure" : "AWS";

  const breadcrumbItems = [
    { label: cloudName, href: `/?cloud=${resource.cloudProvider}` },
    { label: resource.name },
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Breadcrumb */}
      <BreadcrumbNav items={breadcrumbItems} />

      {/* Back button */}
      <Link href="/">
        <Button variant="ghost" className="mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Atlas
        </Button>
      </Link>

      {/* Header */}
      <div className="flex items-start gap-4 mb-8">
        <div
          className="w-16 h-16 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: category.color }}
        >
          <span className="text-2xl font-bold text-white">
            {resource.prefix.replace("-", "")}
          </span>
        </div>
        <div>
          <h1 className="text-3xl font-bold mb-2">{resource.name}</h1>
          <div className="flex gap-2">
            <Badge
              style={{
                backgroundColor: category.color,
                color: "#fff",
              }}
            >
              {category.name}
            </Badge>
            <Badge variant="outline">
              {cloudName}
            </Badge>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {/* General Section */}
        <Card>
          <CardHeader>
            <CardTitle>General</CardTitle>
            <p className="text-sm text-muted-foreground">
              General information about the service.
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold text-sm mb-1">Description</h4>
              <p className="text-muted-foreground">{resource.description}</p>
            </div>

            <Separator />

            <div>
              <h4 className="font-semibold text-sm mb-1">
                {isAzure ? "Namespace and Entity" : "Service Namespace"}
              </h4>
              <code className="px-2 py-1 bg-muted rounded text-sm">
                {isAzure
                  ? (resource as AzureResource).namespace
                  : (resource as AwsResource).serviceNamespace}
              </code>
            </div>

            {!isAzure && (resource as AwsResource).arnPattern && (
              <>
                <Separator />
                <div>
                  <h4 className="font-semibold text-sm mb-1">ARN Pattern</h4>
                  <code className="px-2 py-1 bg-muted rounded text-sm break-all">
                    {(resource as AwsResource).arnPattern}
                  </code>
                </div>
              </>
            )}

            <Separator />

            <div>
              <h4 className="font-semibold text-sm mb-2">References</h4>
              <div className="flex flex-wrap gap-2">
                {isAzure ? (
                  <AzureReferencesSection resource={resource as AzureResource} />
                ) : (
                  <AwsReferencesSection resource={resource as AwsResource} />
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Chat Section */}
        <ChatSection resource={resource} />

        {/* Naming Section */}
        <Card>
          <CardHeader>
            <CardTitle>Naming</CardTitle>
            <p className="text-sm text-muted-foreground">
              The conventions, rules, and restrictions for naming this service.
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold text-sm mb-1">Naming Convention</h4>
                <code className="px-2 py-1 bg-muted rounded text-sm">
                  {resource.naming.convention}
                </code>
              </div>
              <div>
                <h4 className="font-semibold text-sm mb-1">Length</h4>
                <p className="text-muted-foreground">{resource.naming.length}</p>
              </div>
            </div>

            <Separator />

            <div>
              <h4 className="font-semibold text-sm mb-1">Valid Characters</h4>
              <p className="text-muted-foreground">
                {resource.naming.validCharacters}
              </p>
            </div>

            <Separator />

            <div>
              <h4 className="font-semibold text-sm mb-1">Scope</h4>
              <p className="text-muted-foreground">{resource.naming.scope}</p>
            </div>
          </CardContent>
        </Card>

        {/* Code Section */}
        <Card>
          <CardHeader>
            <CardTitle>Code</CardTitle>
            <p className="text-sm text-muted-foreground">
              Deploy your infrastructure as code using your preferred tooling.
            </p>
          </CardHeader>
          <CardContent>
            {isAzure ? (
              <AzureCodeSection resource={resource as AzureResource} />
            ) : (
              <AwsCodeSection resource={resource as AwsResource} />
            )}
          </CardContent>
        </Card>

        {/* Utilities Section */}
        <Card>
          <CardHeader>
            <CardTitle>Utilities</CardTitle>
            <p className="text-sm text-muted-foreground">
              Utilities to support app deployment or configuration.
            </p>
          </CardHeader>
          <CardContent>
            {isAzure ? (
              <AzureUtilitiesSection resource={resource as AzureResource} />
            ) : (
              <AwsUtilitiesSection resource={resource as AwsResource} />
            )}
          </CardContent>
        </Card>

        {/* Private Endpoints Section (Azure only) */}
        {isAzure && (resource as AzureResource).privateEndpoints && (
          <Card>
            <CardHeader>
              <CardTitle>Private Endpoints</CardTitle>
              <p className="text-sm text-muted-foreground">
                Details to successfully deploy private endpoints on Azure.
              </p>
            </CardHeader>
            <CardContent>
              <PrivateEndpointsSection
                privateEndpoints={(resource as AzureResource).privateEndpoints!}
              />
            </CardContent>
          </Card>
        )}

        {/* VPC Endpoints Section (AWS only) */}
        {!isAzure && (resource as AwsResource).vpcEndpoints && (
          <Card>
            <CardHeader>
              <CardTitle>VPC Endpoints</CardTitle>
              <p className="text-sm text-muted-foreground">
                Details for configuring VPC endpoints.
              </p>
            </CardHeader>
            <CardContent>
              <VpcEndpointsSection
                vpcEndpoints={(resource as AwsResource).vpcEndpoints!}
              />
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

// Azure References Section
function AzureReferencesSection({ resource }: { resource: AzureResource }) {
  return (
    <>
      {resource.references.microsoftLearn && (
        <Button variant="outline" size="sm" asChild>
          <a
            href={resource.references.microsoftLearn}
            target="_blank"
            rel="noopener noreferrer"
          >
            Microsoft Learn
            <ExternalLink className="ml-2 h-3 w-3" />
          </a>
        </Button>
      )}
      {resource.references.pricing && (
        <Button variant="outline" size="sm" asChild>
          <a
            href={resource.references.pricing}
            target="_blank"
            rel="noopener noreferrer"
          >
            Resource Cost
            <ExternalLink className="ml-2 h-3 w-3" />
          </a>
        </Button>
      )}
    </>
  );
}

// AWS References Section
function AwsReferencesSection({ resource }: { resource: AwsResource }) {
  return (
    <>
      {resource.references.awsDocs && (
        <Button variant="outline" size="sm" asChild>
          <a
            href={resource.references.awsDocs}
            target="_blank"
            rel="noopener noreferrer"
          >
            AWS Docs
            <ExternalLink className="ml-2 h-3 w-3" />
          </a>
        </Button>
      )}
      {resource.references.pricing && (
        <Button variant="outline" size="sm" asChild>
          <a
            href={resource.references.pricing}
            target="_blank"
            rel="noopener noreferrer"
          >
            Pricing
            <ExternalLink className="ml-2 h-3 w-3" />
          </a>
        </Button>
      )}
    </>
  );
}

// Azure Code Section
function AzureCodeSection({ resource }: { resource: AzureResource }) {
  return (
    <Tabs defaultValue="terraform">
      <TabsList className="mb-4">
        {resource.code.terraform && (
          <TabsTrigger value="terraform">Terraform</TabsTrigger>
        )}
        {resource.code.bicep && (
          <TabsTrigger value="bicep">Bicep</TabsTrigger>
        )}
        {resource.code.arm && (
          <TabsTrigger value="arm">ARM Template</TabsTrigger>
        )}
      </TabsList>

      {resource.code.terraform && (
        <TabsContent value="terraform" className="space-y-4">
          {resource.references.terraformDocs && (
            <Button variant="outline" size="sm" asChild>
              <a
                href={resource.references.terraformDocs}
                target="_blank"
                rel="noopener noreferrer"
              >
                Official Documentation
                <img src="/logos/terraform.svg" alt="Terraform" className="ml-2 h-4 w-4" />
              </a>
            </Button>
          )}
          <CodeBlock code={resource.code.terraform} language="terraform" />
        </TabsContent>
      )}

      {resource.code.bicep && (
        <TabsContent value="bicep" className="space-y-4">
          {resource.references.bicepDocs && (
            <Button variant="outline" size="sm" asChild>
              <a
                href={resource.references.bicepDocs}
                target="_blank"
                rel="noopener noreferrer"
              >
                Official Documentation
                <img src="/logos/bicep.svg" alt="Bicep" className="ml-2 h-4 w-4" />
              </a>
            </Button>
          )}
          <CodeBlock code={resource.code.bicep} language="bicep" />
        </TabsContent>
      )}

      {resource.code.arm && (
        <TabsContent value="arm" className="space-y-4">
          {resource.references.armDocs && (
            <Button variant="outline" size="sm" asChild>
              <a
                href={resource.references.armDocs}
                target="_blank"
                rel="noopener noreferrer"
              >
                Official Documentation
                <img src="/logos/arm.svg" alt="ARM" className="ml-2 h-4 w-4" />
              </a>
            </Button>
          )}
          <CodeBlock code={resource.code.arm} language="arm" />
        </TabsContent>
      )}
    </Tabs>
  );
}

// AWS Code Section
function AwsCodeSection({ resource }: { resource: AwsResource }) {
  return (
    <Tabs defaultValue="terraform">
      <TabsList className="mb-4">
        {resource.code.terraform && (
          <TabsTrigger value="terraform">Terraform</TabsTrigger>
        )}
        {resource.code.cloudformation && (
          <TabsTrigger value="cloudformation">CloudFormation</TabsTrigger>
        )}
        {resource.code.cdk && (
          <TabsTrigger value="cdk">CDK</TabsTrigger>
        )}
      </TabsList>

      {resource.code.terraform && (
        <TabsContent value="terraform" className="space-y-4">
          {resource.references.terraformDocs && (
            <Button variant="outline" size="sm" asChild>
              <a
                href={resource.references.terraformDocs}
                target="_blank"
                rel="noopener noreferrer"
              >
                Official Documentation
                <img src="/logos/terraform.svg" alt="Terraform" className="ml-2 h-4 w-4" />
              </a>
            </Button>
          )}
          <CodeBlock code={resource.code.terraform} language="terraform" />
        </TabsContent>
      )}

      {resource.code.cloudformation && (
        <TabsContent value="cloudformation" className="space-y-4">
          {resource.references.cloudformationDocs && (
            <Button variant="outline" size="sm" asChild>
              <a
                href={resource.references.cloudformationDocs}
                target="_blank"
                rel="noopener noreferrer"
              >
                Official Documentation
                <img src="/logos/cloudformation.svg" alt="CloudFormation" className="ml-2 h-4 w-4" />
              </a>
            </Button>
          )}
          <CodeBlock code={resource.code.cloudformation} language="yaml" />
        </TabsContent>
      )}

      {resource.code.cdk && (
        <TabsContent value="cdk" className="space-y-4">
          {resource.references.cdkDocs && (
            <Button variant="outline" size="sm" asChild>
              <a
                href={resource.references.cdkDocs}
                target="_blank"
                rel="noopener noreferrer"
              >
                Official Documentation
                <img src="/logos/cdk.svg" alt="CDK" className="ml-2 h-4 w-4" />
              </a>
            </Button>
          )}
          <CodeBlock code={resource.code.cdk} language="typescript" />
        </TabsContent>
      )}
    </Tabs>
  );
}

// Azure Utilities Section
function AzureUtilitiesSection({ resource }: { resource: AzureResource }) {
  return (
    <div className="flex flex-wrap gap-2">
      {resource.utilities?.portalUrl && (
        <Button variant="outline" size="sm" asChild>
          <a
            href={resource.utilities.portalUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Azure Portal
            <img src="/logos/microsoft-azure.svg" alt="Azure" className="ml-2 h-4 w-4" />
          </a>
        </Button>
      )}
      <Button variant="outline" size="sm" asChild>
        <a
          href="https://shell.azure.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          Cloud Shell
          <Terminal className="ml-2 h-4 w-4" />
        </a>
      </Button>
      {resource.references.pricing && (
        <Button variant="outline" size="sm" asChild>
          <a
            href={resource.references.pricing}
            target="_blank"
            rel="noopener noreferrer"
          >
            Pricing Calculator
            <Calculator className="ml-2 h-4 w-4" />
          </a>
        </Button>
      )}
    </div>
  );
}

// AWS Utilities Section
function AwsUtilitiesSection({ resource }: { resource: AwsResource }) {
  return (
    <div className="flex flex-wrap gap-2">
      {resource.utilities?.consoleUrl && (
        <Button variant="outline" size="sm" asChild>
          <a
            href={resource.utilities.consoleUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            AWS Console
            <img src="/logos/aws.svg" alt="AWS" className="ml-2 h-4 w-4" />
          </a>
        </Button>
      )}
      <Button variant="outline" size="sm" asChild>
        <a
          href="https://console.aws.amazon.com/cloudshell/"
          target="_blank"
          rel="noopener noreferrer"
        >
          CloudShell
          <Terminal className="ml-2 h-4 w-4" />
        </a>
      </Button>
      {resource.references.pricing && (
        <Button variant="outline" size="sm" asChild>
          <a
            href={resource.references.pricing}
            target="_blank"
            rel="noopener noreferrer"
          >
            Pricing
            <Calculator className="ml-2 h-4 w-4" />
          </a>
        </Button>
      )}
    </div>
  );
}

// VPC Endpoints Section (AWS)
function VpcEndpointsSection({
  vpcEndpoints,
}: {
  vpcEndpoints: VpcEndpointConfig;
}) {
  return (
    <div className="space-y-4">
      <div>
        <h4 className="font-semibold text-sm mb-1">Service Name</h4>
        <code className="px-2 py-1 bg-muted rounded text-sm">
          {vpcEndpoints.serviceName}
        </code>
      </div>
      <Separator />
      <div>
        <h4 className="font-semibold text-sm mb-1">Endpoint Type</h4>
        <code className="px-2 py-1 bg-muted rounded text-sm">
          {vpcEndpoints.endpointType}
        </code>
      </div>
      {vpcEndpoints.privateDnsEnabled !== undefined && (
        <>
          <Separator />
          <div>
            <h4 className="font-semibold text-sm mb-1">Private DNS Enabled</h4>
            <code className="px-2 py-1 bg-muted rounded text-sm">
              {vpcEndpoints.privateDnsEnabled ? "Yes" : "No"}
            </code>
          </div>
        </>
      )}
    </div>
  );
}

// Private Endpoints Section (Azure)
interface PrivateEndpointsSectionProps {
  privateEndpoints: {
    commercial?: PrivateEndpointConfig;
    government?: PrivateEndpointConfig;
    china?: PrivateEndpointConfig;
  };
}

function PrivateEndpointsSection({
  privateEndpoints,
}: PrivateEndpointsSectionProps) {
  const availableTabs: string[] = [];
  if (privateEndpoints.commercial) availableTabs.push("commercial");
  if (privateEndpoints.government) availableTabs.push("government");
  if (privateEndpoints.china) availableTabs.push("china");

  const [activeTab, setActiveTab] = useState(availableTabs[0] || "commercial");

  const getConfig = (tab: string): PrivateEndpointConfig | undefined => {
    switch (tab) {
      case "commercial":
        return privateEndpoints.commercial;
      case "government":
        return privateEndpoints.government;
      case "china":
        return privateEndpoints.china;
      default:
        return undefined;
    }
  };

  const config = getConfig(activeTab);

  if (!config) return null;

  return (
    <div className="space-y-4">
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          {privateEndpoints.commercial && (
            <TabsTrigger value="commercial">Commercial</TabsTrigger>
          )}
          {privateEndpoints.government && (
            <TabsTrigger value="government">Government</TabsTrigger>
          )}
          {privateEndpoints.china && (
            <TabsTrigger value="china">China</TabsTrigger>
          )}
        </TabsList>
      </Tabs>

      <div className="space-y-4">
        <div>
          <h4 className="font-semibold text-sm mb-2">Sub-Resource Names</h4>
          <div className="flex flex-wrap gap-2">
            {config.subResourceNames.map((name) => (
              <code key={name} className="px-2 py-1 bg-muted rounded text-sm">
                {name}
              </code>
            ))}
          </div>
        </div>

        <Separator />

        <div>
          <h4 className="font-semibold text-sm mb-2">Private DNS Zone Names</h4>
          <div className="flex flex-wrap gap-2">
            {config.privateDnsZoneNames.map((name) => (
              <code key={name} className="px-2 py-1 bg-muted rounded text-sm">
                {name}
              </code>
            ))}
          </div>
        </div>

        <Separator />

        <div>
          <h4 className="font-semibold text-sm mb-2">Public DNS Zone Forwarders</h4>
          <div className="flex flex-wrap gap-2">
            {config.publicDnsZoneForwarders.map((name) => (
              <code key={name} className="px-2 py-1 bg-muted rounded text-sm">
                {name}
              </code>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
