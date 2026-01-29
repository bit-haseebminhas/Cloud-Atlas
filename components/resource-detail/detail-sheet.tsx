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
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { ChatSection } from "./chat-section";
import { CodeBlock } from "./code-block";
import { Terminal, Calculator } from "lucide-react";

interface DetailSheetProps {
  resource: CloudResource | null;
  open: boolean;
  onClose: () => void;
}

export function DetailSheet({ resource, open, onClose }: DetailSheetProps) {
  if (!resource) return null;

  const category = getCategoryConfig(resource.category);
  const isAzure = isAzureResource(resource);

  return (
    <Sheet open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto gap-0">
        <SheetHeader className="pb-6">
          <div className="flex items-start gap-3">
            <div
              className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0"
              style={{ backgroundColor: category.color }}
            >
              <span className="text-lg font-bold text-white">
                {resource.prefix.replace("-", "")}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <SheetTitle className="text-xl">{resource.name}</SheetTitle>
            </div>
          </div>
        </SheetHeader>

        <div className="space-y-6 px-4 pb-6">
          {/* General Section */}
          <GeneralSection resource={resource} category={category} />

          <Separator />

          {/* Code Section */}
          {isAzure ? (
            <AzureCodeSection resource={resource as AzureResource} />
          ) : (
            <AwsCodeSection resource={resource as AwsResource} />
          )}

          <Separator />

          {/* Utilities Section */}
          {isAzure ? (
            <AzureUtilitiesSection resource={resource as AzureResource} />
          ) : (
            <AwsUtilitiesSection resource={resource as AwsResource} />
          )}

          {/* Private Endpoints Section (Azure only) */}
          {isAzure && (resource as AzureResource).privateEndpoints && (
            <>
              <Separator />
              <div>
                <h3 className="font-semibold text-lg mb-1">Private Endpoints</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Details to deploy private endpoints on Azure.
                </p>
                <PrivateEndpointsSection
                  privateEndpoints={(resource as AzureResource).privateEndpoints!}
                />
              </div>
            </>
          )}

          {/* VPC Endpoints Section (AWS only) */}
          {!isAzure && (resource as AwsResource).vpcEndpoints && (
            <>
              <Separator />
              <VpcEndpointsSection
                vpcEndpoints={(resource as AwsResource).vpcEndpoints!}
              />
            </>
          )}

          <Separator />

          {/* Chat Section */}
          <ChatSection resource={resource} />
        </div>
      </SheetContent>
    </Sheet>
  );
}

// General Section Component
function GeneralSection({
  resource,
  category,
}: {
  resource: CloudResource;
  category: ReturnType<typeof getCategoryConfig>;
}) {
  const isAzure = isAzureResource(resource);

  return (
    <div>
      <h3 className="font-semibold text-lg mb-1">General</h3>
      <p className="text-sm text-muted-foreground mb-4">
        General information about the service.
      </p>

      <div className="space-y-3">
        <div>
          <h4 className="font-medium text-sm mb-1">Description</h4>
          <p className="text-sm text-muted-foreground">{resource.description}</p>
        </div>

        <div>
          <h4 className="font-medium text-sm mb-1">
            {isAzure ? "Namespace and Entity" : "Service Namespace"}
          </h4>
          <Badge variant="secondary" className="font-mono text-xs">
            {isAzure
              ? (resource as AzureResource).namespace
              : (resource as AwsResource).serviceNamespace}
          </Badge>
        </div>

        {!isAzure && (resource as AwsResource).arnPattern && (
          <div>
            <h4 className="font-medium text-sm mb-1">ARN Pattern</h4>
            <Badge variant="secondary" className="font-mono text-xs">
              {(resource as AwsResource).arnPattern}
            </Badge>
          </div>
        )}

        <div>
          <h4 className="font-medium text-sm mb-1">Category</h4>
          <Badge
            style={{
              backgroundColor: category.color,
              color: "#fff",
            }}
          >
            {category.name}
          </Badge>
        </div>

        <div>
          <h4 className="font-medium text-sm mb-1">References</h4>
          <div className="flex flex-wrap gap-2">
            {isAzure ? (
              <AzureReferences resource={resource as AzureResource} />
            ) : (
              <AwsReferences resource={resource as AwsResource} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Azure References
function AzureReferences({ resource }: { resource: AzureResource }) {
  return (
    <>
      {resource.references.microsoftLearn && (
        <Button variant="outline" size="sm" asChild>
          <a
            href={resource.references.microsoftLearn}
            target="_blank"
            rel="noopener noreferrer"
            className="gap-2"
          >
            Microsoft Learn
            <span className="text-base">🪟</span>
          </a>
        </Button>
      )}
      {resource.references.pricing && (
        <Button variant="outline" size="sm" asChild>
          <a
            href={resource.references.pricing}
            target="_blank"
            rel="noopener noreferrer"
            className="gap-2"
          >
            Pricing
            <span className="text-base">🪟</span>
          </a>
        </Button>
      )}
    </>
  );
}

// AWS References
function AwsReferences({ resource }: { resource: AwsResource }) {
  return (
    <>
      {resource.references.awsDocs && (
        <Button variant="outline" size="sm" asChild>
          <a
            href={resource.references.awsDocs}
            target="_blank"
            rel="noopener noreferrer"
            className="gap-2"
          >
            AWS Docs
            <img src="/logos/aws.svg" alt="AWS" className="h-4 w-4" />
          </a>
        </Button>
      )}
      {resource.references.pricing && (
        <Button variant="outline" size="sm" asChild>
          <a
            href={resource.references.pricing}
            target="_blank"
            rel="noopener noreferrer"
            className="gap-2"
          >
            Pricing
            <img src="/logos/aws.svg" alt="AWS" className="h-4 w-4" />
          </a>
        </Button>
      )}
    </>
  );
}

// Azure Code Section
function AzureCodeSection({ resource }: { resource: AzureResource }) {
  return (
    <div>
      <h3 className="font-semibold text-lg mb-1">Code</h3>
      <p className="text-sm text-muted-foreground mb-4">
        Deploy your infrastructure as code.
      </p>
      <Tabs defaultValue="terraform" className="w-full">
        <TabsList className="mb-3 w-full justify-start">
          {resource.code.terraform && (
            <TabsTrigger value="terraform" className="text-xs">
              Terraform
            </TabsTrigger>
          )}
          {resource.code.bicep && (
            <TabsTrigger value="bicep" className="text-xs">
              Bicep
            </TabsTrigger>
          )}
          {resource.code.arm && (
            <TabsTrigger value="arm" className="text-xs">
              ARM Template
            </TabsTrigger>
          )}
        </TabsList>

        {resource.code.terraform && (
          <TabsContent value="terraform" className="mt-2 space-y-2">
            {resource.references.terraformDocs && (
              <Button variant="outline" size="sm" asChild>
                <a
                  href={resource.references.terraformDocs}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Official Documentation
                  <img
                    src="/logos/terraform.svg"
                    alt="Terraform"
                    className="ml-2 h-4 w-4"
                  />
                </a>
              </Button>
            )}
            <CodeBlock code={resource.code.terraform} language="terraform" />
          </TabsContent>
        )}

        {resource.code.bicep && (
          <TabsContent value="bicep" className="mt-2 space-y-2">
            {resource.references.bicepDocs && (
              <Button variant="outline" size="sm" asChild>
                <a
                  href={resource.references.bicepDocs}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Official Documentation
                  <img
                    src="/logos/bicep.svg"
                    alt="Bicep"
                    className="ml-2 h-4 w-4"
                  />
                </a>
              </Button>
            )}
            <CodeBlock code={resource.code.bicep} language="bicep" />
          </TabsContent>
        )}

        {resource.code.arm && (
          <TabsContent value="arm" className="mt-2 space-y-2">
            {resource.references.armDocs && (
              <Button variant="outline" size="sm" asChild>
                <a
                  href={resource.references.armDocs}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Official Documentation
                  <img
                    src="/logos/arm.svg"
                    alt="ARM"
                    className="ml-2 h-4 w-4"
                  />
                </a>
              </Button>
            )}
            <CodeBlock code={resource.code.arm} language="json" />
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}

// AWS Code Section
function AwsCodeSection({ resource }: { resource: AwsResource }) {
  return (
    <div>
      <h3 className="font-semibold text-lg mb-1">Code</h3>
      <p className="text-sm text-muted-foreground mb-4">
        Deploy your infrastructure as code.
      </p>
      <Tabs defaultValue="terraform" className="w-full">
        <TabsList className="mb-3 w-full justify-start">
          {resource.code.terraform && (
            <TabsTrigger value="terraform" className="text-xs">
              Terraform
            </TabsTrigger>
          )}
          {resource.code.cloudformation && (
            <TabsTrigger value="cloudformation" className="text-xs">
              CloudFormation
            </TabsTrigger>
          )}
          {resource.code.cdk && (
            <TabsTrigger value="cdk" className="text-xs">
              CDK
            </TabsTrigger>
          )}
        </TabsList>

        {resource.code.terraform && (
          <TabsContent value="terraform" className="mt-2 space-y-2">
            {resource.references.terraformDocs && (
              <Button variant="outline" size="sm" asChild>
                <a
                  href={resource.references.terraformDocs}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Official Documentation
                  <img
                    src="/logos/terraform.svg"
                    alt="Terraform"
                    className="ml-2 h-4 w-4"
                  />
                </a>
              </Button>
            )}
            <CodeBlock code={resource.code.terraform} language="terraform" />
          </TabsContent>
        )}

        {resource.code.cloudformation && (
          <TabsContent value="cloudformation" className="mt-2 space-y-2">
            {resource.references.cloudformationDocs && (
              <Button variant="outline" size="sm" asChild>
                <a
                  href={resource.references.cloudformationDocs}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Official Documentation
                  <img
                    src="/logos/cloudformation.svg"
                    alt="CloudFormation"
                    className="ml-2 h-4 w-4"
                  />
                </a>
              </Button>
            )}
            <CodeBlock code={resource.code.cloudformation} language="yaml" />
          </TabsContent>
        )}

        {resource.code.cdk && (
          <TabsContent value="cdk" className="mt-2 space-y-2">
            {resource.references.cdkDocs && (
              <Button variant="outline" size="sm" asChild>
                <a
                  href={resource.references.cdkDocs}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Official Documentation
                  <img
                    src="/logos/cdk.svg"
                    alt="CDK"
                    className="ml-2 h-4 w-4"
                  />
                </a>
              </Button>
            )}
            <CodeBlock code={resource.code.cdk} language="typescript" />
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}

// Azure Utilities Section
function AzureUtilitiesSection({ resource }: { resource: AzureResource }) {
  return (
    <div>
      <h3 className="font-semibold text-lg mb-1">Utilities</h3>
      <p className="text-sm text-muted-foreground mb-4">
        Utilities to support app deployment or configuration.
      </p>
      <div className="flex flex-wrap gap-2">
        {resource.utilities?.portalUrl && (
          <Button variant="outline" size="sm" asChild>
            <a
              href={resource.utilities.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Azure Portal
              <img
                src="/logos/microsoft-azure.svg"
                alt="Azure"
                className="ml-2 h-4 w-4"
              />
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
    </div>
  );
}

// AWS Utilities Section
function AwsUtilitiesSection({ resource }: { resource: AwsResource }) {
  return (
    <div>
      <h3 className="font-semibold text-lg mb-1">Utilities</h3>
      <p className="text-sm text-muted-foreground mb-4">
        Utilities to support app deployment or configuration.
      </p>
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
        {resource.utilities?.cliCommand && (
          <div className="w-full mt-2">
            <h4 className="font-medium text-sm mb-1">CLI Command</h4>
            <code className="text-xs bg-muted px-2 py-1 rounded block overflow-x-auto">
              {resource.utilities.cliCommand}
            </code>
          </div>
        )}
      </div>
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
    <div>
      <h3 className="font-semibold text-lg mb-1">VPC Endpoints</h3>
      <p className="text-sm text-muted-foreground mb-4">
        Details for configuring VPC endpoints.
      </p>
      <div className="space-y-3">
        <div>
          <h4 className="font-medium text-sm mb-1">Service Name</h4>
          <Badge variant="secondary" className="font-mono text-xs">
            {vpcEndpoints.serviceName}
          </Badge>
        </div>
        <div>
          <h4 className="font-medium text-sm mb-1">Endpoint Type</h4>
          <Badge variant="secondary" className="font-mono text-xs">
            {vpcEndpoints.endpointType}
          </Badge>
        </div>
        {vpcEndpoints.privateDnsEnabled !== undefined && (
          <div>
            <h4 className="font-medium text-sm mb-1">Private DNS Enabled</h4>
            <Badge variant="secondary" className="font-mono text-xs">
              {vpcEndpoints.privateDnsEnabled ? "Yes" : "No"}
            </Badge>
          </div>
        )}
      </div>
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
    <div className="space-y-3">
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="w-full justify-start">
          {privateEndpoints.commercial && (
            <TabsTrigger value="commercial" className="text-xs">
              Commercial
            </TabsTrigger>
          )}
          {privateEndpoints.government && (
            <TabsTrigger value="government" className="text-xs">
              Government
            </TabsTrigger>
          )}
          {privateEndpoints.china && (
            <TabsTrigger value="china" className="text-xs">
              China
            </TabsTrigger>
          )}
        </TabsList>
      </Tabs>

      <div className="space-y-3">
        <div>
          <h4 className="font-medium text-sm mb-1">Sub-Resource Names</h4>
          <div className="flex flex-wrap gap-1">
            {config.subResourceNames.map((name) => (
              <Badge key={name} variant="secondary" className="font-mono text-xs">
                {name}
              </Badge>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-medium text-sm mb-1">Private DNS Zone Names</h4>
          <div className="flex flex-wrap gap-1">
            {config.privateDnsZoneNames.map((name) => (
              <Badge key={name} variant="secondary" className="font-mono text-xs">
                {name}
              </Badge>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-medium text-sm mb-1">Public DNS Zone Forwarders</h4>
          <div className="flex flex-wrap gap-1">
            {config.publicDnsZoneForwarders.map((name) => (
              <Badge key={name} variant="secondary" className="font-mono text-xs">
                {name}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
