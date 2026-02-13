"use client";

import { useState, useEffect, useRef } from "react";
import {
  CloudResource,
  AzureResource,
  AwsResource,
  GcpResource,
  getCategoryConfig,
  PrivateEndpointConfig,
  VpcEndpointConfig,
} from "@/types/resource";
import { isAzureResource, isAwsResource, isGcpResource } from "@/lib/cloud-resources";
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
import { Terminal, Calculator, Info, Code2, Wrench, Shield, Network, Tag } from "lucide-react";

interface DetailSheetProps {
  resource: CloudResource | null;
  open: boolean;
  onClose: () => void;
}

// Get a slightly darker shade of a color for gradient
function getDarkerShade(hexColor: string): string {
  const hex = hexColor.replace('#', '');
  const r = Math.max(0, parseInt(hex.slice(0, 2), 16) - 40);
  const g = Math.max(0, parseInt(hex.slice(2, 4), 16) - 40);
  const b = Math.max(0, parseInt(hex.slice(4, 6), 16) - 40);
  return `rgb(${r}, ${g}, ${b})`;
}

export function DetailSheet({ resource, open, onClose }: DetailSheetProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  // Reset scroll position when sheet opens or resource changes
  useEffect(() => {
    if (open) {
      // Reset immediately and after animation completes (500ms)
      const resetScroll = () => {
        if (contentRef.current) {
          contentRef.current.scrollTop = 0;
        }
      };
      resetScroll();
      const timer = setTimeout(resetScroll, 50);
      return () => clearTimeout(timer);
    }
  }, [open, resource?.id]);

  if (!resource) return null;

  const category = getCategoryConfig(resource.category);
  const isAzure = isAzureResource(resource);
  const gradientColor = getDarkerShade(category.color);

  return (
    <Sheet open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <SheetContent className="w-full sm:max-w-lg gap-0 p-0">
        <div ref={contentRef} className="h-full overflow-y-auto">
          {/* Gradient Header */}
          <div
            className="p-6 pb-8"
            style={{
              background: `linear-gradient(145deg, ${category.color} 0%, ${gradientColor} 100%)`,
            }}
          >
            <SheetHeader className="pb-0">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0 bg-white/20 backdrop-blur-sm shadow-lg">
                  <span className="text-xl font-bold text-white font-display">
                    {resource.prefix.replace("-", "")}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <SheetTitle className="text-xl text-white font-display">
                    {resource.name}
                  </SheetTitle>
                  <p className="text-sm text-white/80 mt-1 line-clamp-2">
                    {resource.description}
                  </p>
                </div>
              </div>
            </SheetHeader>
          </div>

          <div className="space-y-6 px-6 py-6">
          {/* General Section */}
          <GeneralSection resource={resource} category={category} />

          <Separator className="opacity-50" />

          {/* Naming Section */}
          <NamingSection resource={resource} />

          <Separator className="opacity-50" />

          {/* Code Section */}
          {isAzure ? (
            <AzureCodeSection resource={resource as AzureResource} />
          ) : isGcpResource(resource) ? (
            <GcpCodeSection resource={resource as GcpResource} />
          ) : (
            <AwsCodeSection resource={resource as AwsResource} />
          )}

          <Separator className="opacity-50" />

          {/* Utilities Section */}
          {isAzure ? (
            <AzureUtilitiesSection resource={resource as AzureResource} />
          ) : isGcpResource(resource) ? (
            <GcpUtilitiesSection resource={resource as GcpResource} />
          ) : (
            <AwsUtilitiesSection resource={resource as AwsResource} />
          )}

          {/* Private Endpoints Section (Azure only) */}
          {isAzure && (resource as AzureResource).privateEndpoints && (
            <>
              <Separator className="opacity-50" />
              <div>
                <SectionHeader
                  icon={<Shield className="h-4 w-4" />}
                  title="Private Endpoints"
                  description="Details to deploy private endpoints on Azure."
                />
                <PrivateEndpointsSection
                  privateEndpoints={(resource as AzureResource).privateEndpoints!}
                />
              </div>
            </>
          )}

          {/* VPC Endpoints Section (AWS only) */}
          {isAwsResource(resource) && (resource as AwsResource).vpcEndpoints && (
            <>
              <Separator className="opacity-50" />
              <VpcEndpointsSection
                vpcEndpoints={(resource as AwsResource).vpcEndpoints!}
              />
            </>
          )}

          <Separator className="opacity-50" />

          {/* Chat Section */}
          <ChatSection resource={resource} />
        </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

// Section Header Component
function SectionHeader({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-4">
      <div className="flex items-center gap-2 mb-1">
        <span className="text-primary">{icon}</span>
        <h3 className="font-semibold text-lg font-display">{title}</h3>
      </div>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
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
      <SectionHeader
        icon={<Info className="h-4 w-4" />}
        title="General"
        description="General information about the service."
      />

      <div className="space-y-4">
        <div>
          <h4 className="font-medium text-sm mb-1.5 text-muted-foreground">
            {isAzure ? "Namespace and Entity" : isGcpResource(resource) ? "Service ID" : "Service Namespace"}
          </h4>
          <Badge variant="secondary" className="font-mono text-xs">
            {isAzure
              ? (resource as AzureResource).namespace
              : isGcpResource(resource)
              ? (resource as GcpResource).serviceId
              : (resource as AwsResource).serviceNamespace}
          </Badge>
        </div>

        {isAwsResource(resource) && (resource as AwsResource).arnPattern && (
          <div>
            <h4 className="font-medium text-sm mb-1.5 text-muted-foreground">ARN Pattern</h4>
            <Badge variant="secondary" className="font-mono text-xs">
              {(resource as AwsResource).arnPattern}
            </Badge>
          </div>
        )}

        {isGcpResource(resource) && (resource as GcpResource).resourcePattern && (
          <div>
            <h4 className="font-medium text-sm mb-1.5 text-muted-foreground">Resource Pattern</h4>
            <Badge variant="secondary" className="font-mono text-xs">
              {(resource as GcpResource).resourcePattern}
            </Badge>
          </div>
        )}

        <div>
          <h4 className="font-medium text-sm mb-1.5 text-muted-foreground">Category</h4>
          <Badge
            className="font-medium"
            style={{
              backgroundColor: category.color,
              color: "#fff",
            }}
          >
            {category.name}
          </Badge>
        </div>

        <div>
          <h4 className="font-medium text-sm mb-1.5 text-muted-foreground">References</h4>
          <div className="flex flex-wrap gap-2">
            {isAzure ? (
              <AzureReferences resource={resource as AzureResource} />
            ) : isGcpResource(resource) ? (
              <GcpReferences resource={resource as GcpResource} />
            ) : (
              <AwsReferences resource={resource as AwsResource} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Naming Section Component
function NamingSection({ resource }: { resource: CloudResource }) {
  return (
    <div>
      <SectionHeader
        icon={<Tag className="h-4 w-4" />}
        title="Naming"
        description="The conventions, rules, and restrictions for naming this service."
      />

      <div className="space-y-4">
        {/* Naming Convention - styled code box */}
        <div>
          <h4 className="font-semibold text-sm mb-2">Naming Convention</h4>
          <div className="inline-block bg-muted border border-border/50 rounded-lg px-4 py-2.5">
            <code className="font-mono text-sm">{resource.naming.convention}</code>
          </div>
        </div>

        {/* Length */}
        <div>
          <h4 className="font-semibold text-sm mb-1">Length</h4>
          <p className="text-sm text-foreground">{resource.naming.length}</p>
        </div>

        {/* Valid Characters */}
        <div>
          <h4 className="font-semibold text-sm mb-1">Valid Characters</h4>
          <p className="text-sm text-foreground">{resource.naming.validCharacters}</p>
        </div>

        {/* Scope */}
        <div>
          <h4 className="font-semibold text-sm mb-1">Scope</h4>
          <p className="text-sm text-foreground">{resource.naming.scope}</p>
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
        <Button variant="outline" size="sm" asChild className="transition-all hover:shadow-md">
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
        <Button variant="outline" size="sm" asChild className="transition-all hover:shadow-md">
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
        <Button variant="outline" size="sm" asChild className="transition-all hover:shadow-md">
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
        <Button variant="outline" size="sm" asChild className="transition-all hover:shadow-md">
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
      <SectionHeader
        icon={<Code2 className="h-4 w-4" />}
        title="Code"
        description="Deploy your infrastructure as code."
      />
      <Tabs defaultValue="terraform" className="w-full">
        <TabsList className="mb-3 w-full justify-start bg-muted/50">
          {resource.code.terraform && (
            <TabsTrigger value="terraform" className="text-xs data-[state=active]:bg-background data-[state=active]:shadow-sm">
              Terraform
            </TabsTrigger>
          )}
          {resource.code.bicep && (
            <TabsTrigger value="bicep" className="text-xs data-[state=active]:bg-background data-[state=active]:shadow-sm">
              Bicep
            </TabsTrigger>
          )}
          {resource.code.arm && (
            <TabsTrigger value="arm" className="text-xs data-[state=active]:bg-background data-[state=active]:shadow-sm">
              ARM Template
            </TabsTrigger>
          )}
        </TabsList>

        {resource.code.terraform && (
          <TabsContent value="terraform" className="mt-2 space-y-3">
            {resource.references.terraformDocs && (
              <Button variant="outline" size="sm" asChild className="transition-all hover:shadow-md">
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
          <TabsContent value="bicep" className="mt-2 space-y-3">
            {resource.references.bicepDocs && (
              <Button variant="outline" size="sm" asChild className="transition-all hover:shadow-md">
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
          <TabsContent value="arm" className="mt-2 space-y-3">
            {resource.references.armDocs && (
              <Button variant="outline" size="sm" asChild className="transition-all hover:shadow-md">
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
      <SectionHeader
        icon={<Code2 className="h-4 w-4" />}
        title="Code"
        description="Deploy your infrastructure as code."
      />
      <Tabs defaultValue="terraform" className="w-full">
        <TabsList className="mb-3 w-full justify-start bg-muted/50">
          {resource.code.terraform && (
            <TabsTrigger value="terraform" className="text-xs data-[state=active]:bg-background data-[state=active]:shadow-sm">
              Terraform
            </TabsTrigger>
          )}
          {resource.code.cloudformation && (
            <TabsTrigger value="cloudformation" className="text-xs data-[state=active]:bg-background data-[state=active]:shadow-sm">
              CloudFormation
            </TabsTrigger>
          )}
          {resource.code.cdk && (
            <TabsTrigger value="cdk" className="text-xs data-[state=active]:bg-background data-[state=active]:shadow-sm">
              CDK
            </TabsTrigger>
          )}
        </TabsList>

        {resource.code.terraform && (
          <TabsContent value="terraform" className="mt-2 space-y-3">
            {resource.references.terraformDocs && (
              <Button variant="outline" size="sm" asChild className="transition-all hover:shadow-md">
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
          <TabsContent value="cloudformation" className="mt-2 space-y-3">
            {resource.references.cloudformationDocs && (
              <Button variant="outline" size="sm" asChild className="transition-all hover:shadow-md">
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
          <TabsContent value="cdk" className="mt-2 space-y-3">
            {resource.references.cdkDocs && (
              <Button variant="outline" size="sm" asChild className="transition-all hover:shadow-md">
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
      <SectionHeader
        icon={<Wrench className="h-4 w-4" />}
        title="Utilities"
        description="Utilities to support app deployment or configuration."
      />
      <div className="flex flex-wrap gap-2">
        {resource.utilities?.portalUrl && (
          <Button variant="outline" size="sm" asChild className="transition-all hover:shadow-md">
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
        <Button variant="outline" size="sm" asChild className="transition-all hover:shadow-md">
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
          <Button variant="outline" size="sm" asChild className="transition-all hover:shadow-md">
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
      <SectionHeader
        icon={<Wrench className="h-4 w-4" />}
        title="Utilities"
        description="Utilities to support app deployment or configuration."
      />
      <div className="flex flex-wrap gap-2">
        {resource.utilities?.consoleUrl && (
          <Button variant="outline" size="sm" asChild className="transition-all hover:shadow-md">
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
        <Button variant="outline" size="sm" asChild className="transition-all hover:shadow-md">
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
          <Button variant="outline" size="sm" asChild className="transition-all hover:shadow-md">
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
          <div className="w-full mt-3">
            <h4 className="font-medium text-sm mb-1.5 text-muted-foreground">CLI Command</h4>
            <code className="text-xs bg-muted px-3 py-2 rounded-lg block overflow-x-auto font-mono border border-border/50">
              {resource.utilities.cliCommand}
            </code>
          </div>
        )}
      </div>
    </div>
  );
}

// GCP References
function GcpReferences({ resource }: { resource: GcpResource }) {
  return (
    <>
      {resource.references.googleCloudDocs && (
        <Button variant="outline" size="sm" asChild className="transition-all hover:shadow-md">
          <a
            href={resource.references.googleCloudDocs}
            target="_blank"
            rel="noopener noreferrer"
            className="gap-2"
          >
            Google Cloud Docs
            <img src="/logos/google-cloud.svg" alt="GCP" className="h-4 w-4" />
          </a>
        </Button>
      )}
      {resource.references.pricing && (
        <Button variant="outline" size="sm" asChild className="transition-all hover:shadow-md">
          <a
            href={resource.references.pricing}
            target="_blank"
            rel="noopener noreferrer"
            className="gap-2"
          >
            Pricing
            <img src="/logos/google-cloud.svg" alt="GCP" className="h-4 w-4" />
          </a>
        </Button>
      )}
    </>
  );
}

// GCP Code Section
function GcpCodeSection({ resource }: { resource: GcpResource }) {
  return (
    <div>
      <SectionHeader
        icon={<Code2 className="h-4 w-4" />}
        title="Code"
        description="Deploy your infrastructure as code."
      />
      <Tabs defaultValue="terraform" className="w-full">
        <TabsList className="mb-3 w-full justify-start bg-muted/50">
          {resource.code.terraform && (
            <TabsTrigger value="terraform" className="text-xs data-[state=active]:bg-background data-[state=active]:shadow-sm">
              Terraform
            </TabsTrigger>
          )}
          {resource.code.deploymentManager && (
            <TabsTrigger value="deploymentManager" className="text-xs data-[state=active]:bg-background data-[state=active]:shadow-sm">
              Deployment Manager
            </TabsTrigger>
          )}
        </TabsList>

        {resource.code.terraform && (
          <TabsContent value="terraform" className="mt-2 space-y-3">
            {resource.references.terraformDocs && (
              <Button variant="outline" size="sm" asChild className="transition-all hover:shadow-md">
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

        {resource.code.deploymentManager && (
          <TabsContent value="deploymentManager" className="mt-2 space-y-3">
            {resource.references.deploymentManagerDocs && (
              <Button variant="outline" size="sm" asChild className="transition-all hover:shadow-md">
                <a
                  href={resource.references.deploymentManagerDocs}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Official Documentation
                  <img
                    src="/logos/deployment-manager.svg"
                    alt="Deployment Manager"
                    className="ml-2 h-4 w-4"
                  />
                </a>
              </Button>
            )}
            <CodeBlock code={resource.code.deploymentManager} language="yaml" />
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}

// GCP Utilities Section
function GcpUtilitiesSection({ resource }: { resource: GcpResource }) {
  return (
    <div>
      <SectionHeader
        icon={<Wrench className="h-4 w-4" />}
        title="Utilities"
        description="Utilities to support app deployment or configuration."
      />
      <div className="flex flex-wrap gap-2">
        {resource.utilities?.consoleUrl && (
          <Button variant="outline" size="sm" asChild className="transition-all hover:shadow-md">
            <a
              href={resource.utilities.consoleUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Cloud Console
              <img src="/logos/google-cloud.svg" alt="GCP" className="ml-2 h-4 w-4" />
            </a>
          </Button>
        )}
        <Button variant="outline" size="sm" asChild className="transition-all hover:shadow-md">
          <a
            href="https://shell.cloud.google.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Cloud Shell
            <Terminal className="ml-2 h-4 w-4" />
          </a>
        </Button>
        {resource.references.pricing && (
          <Button variant="outline" size="sm" asChild className="transition-all hover:shadow-md">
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
        {resource.utilities?.gcloudCommand && (
          <div className="w-full mt-3">
            <h4 className="font-medium text-sm mb-1.5 text-muted-foreground">gcloud Command</h4>
            <code className="text-xs bg-muted px-3 py-2 rounded-lg block overflow-x-auto font-mono border border-border/50">
              {resource.utilities.gcloudCommand}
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
      <SectionHeader
        icon={<Network className="h-4 w-4" />}
        title="VPC Endpoints"
        description="Details for configuring VPC endpoints."
      />
      <div className="space-y-4">
        <div>
          <h4 className="font-medium text-sm mb-1.5 text-muted-foreground">Service Name</h4>
          <Badge variant="secondary" className="font-mono text-xs">
            {vpcEndpoints.serviceName}
          </Badge>
        </div>
        <div>
          <h4 className="font-medium text-sm mb-1.5 text-muted-foreground">Endpoint Type</h4>
          <Badge variant="secondary" className="font-mono text-xs">
            {vpcEndpoints.endpointType}
          </Badge>
        </div>
        {vpcEndpoints.privateDnsEnabled !== undefined && (
          <div>
            <h4 className="font-medium text-sm mb-1.5 text-muted-foreground">Private DNS Enabled</h4>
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
    <div className="space-y-4">
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="w-full justify-start bg-muted/50">
          {privateEndpoints.commercial && (
            <TabsTrigger value="commercial" className="text-xs data-[state=active]:bg-background data-[state=active]:shadow-sm">
              Commercial
            </TabsTrigger>
          )}
          {privateEndpoints.government && (
            <TabsTrigger value="government" className="text-xs data-[state=active]:bg-background data-[state=active]:shadow-sm">
              Government
            </TabsTrigger>
          )}
          {privateEndpoints.china && (
            <TabsTrigger value="china" className="text-xs data-[state=active]:bg-background data-[state=active]:shadow-sm">
              China
            </TabsTrigger>
          )}
        </TabsList>
      </Tabs>

      <div className="space-y-4">
        <div>
          <h4 className="font-medium text-sm mb-1.5 text-muted-foreground">Sub-Resource Names</h4>
          <div className="flex flex-wrap gap-1.5">
            {config.subResourceNames.map((name) => (
              <Badge key={name} variant="secondary" className="font-mono text-xs">
                {name}
              </Badge>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-medium text-sm mb-1.5 text-muted-foreground">Private DNS Zone Names</h4>
          <div className="flex flex-wrap gap-1.5">
            {config.privateDnsZoneNames.map((name) => (
              <Badge key={name} variant="secondary" className="font-mono text-xs">
                {name}
              </Badge>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-medium text-sm mb-1.5 text-muted-foreground">Public DNS Zone Forwarders</h4>
          <div className="flex flex-wrap gap-1.5">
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
