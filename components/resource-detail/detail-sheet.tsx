"use client";

import { useState } from "react";
import { AzureResource, getCategoryConfig, PrivateEndpointConfig } from "@/types/resource";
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
import { ExternalLink, Terminal, Calculator } from "lucide-react";

interface DetailSheetProps {
  resource: AzureResource | null;
  open: boolean;
  onClose: () => void;
}

export function DetailSheet({ resource, open, onClose }: DetailSheetProps) {
  if (!resource) return null;

  const category = getCategoryConfig(resource.category);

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
          <div>
            <h3 className="font-semibold text-lg mb-1">General</h3>
            <p className="text-sm text-muted-foreground mb-4">
              General information about the service.
            </p>

            <div className="space-y-3">
              <div>
                <h4 className="font-medium text-sm mb-1">Description</h4>
                <p className="text-sm text-muted-foreground">
                  {resource.description}
                </p>
              </div>

              <div>
                <h4 className="font-medium text-sm mb-1">Namespace and Entity</h4>
                <Badge variant="secondary" className="font-mono text-xs">
                  {resource.namespace}
                </Badge>
              </div>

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
                        Resource Cost
                        <span className="text-base">🪟</span>
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Code Section */}
          <div>
            <h3 className="font-semibold text-lg mb-1">Code</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Deploy your infrastructure as code.
            </p>
            <Tabs defaultValue="terraform" className="w-full">
              <TabsList className="mb-3 w-full justify-start">
                {resource.code.terraform && (
                  <TabsTrigger value="terraform" className="text-xs">Terraform</TabsTrigger>
                )}
                {resource.code.bicep && (
                  <TabsTrigger value="bicep" className="text-xs">Bicep</TabsTrigger>
                )}
                {resource.code.arm && (
                  <TabsTrigger value="arm" className="text-xs">ARM Template</TabsTrigger>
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
                        <img src="/logos/terraform.svg" alt="Terraform" className="ml-2 h-4 w-4" />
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
                        <img src="/logos/bicep.svg" alt="Bicep" className="ml-2 h-4 w-4" />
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
                        <img src="/logos/arm.svg" alt="ARM" className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  )}
                  <CodeBlock code={resource.code.arm} language="json" />
                </TabsContent>
              )}
            </Tabs>
          </div>

          <Separator />

          {/* Utilities Section */}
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
          </div>

          {/* Private Endpoints Section */}
          {resource.privateEndpoints && (
            <>
              <Separator />
              <div>
                <h3 className="font-semibold text-lg mb-1">Private Endpoints</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Details to deploy private endpoints on Azure.
                </p>
                <PrivateEndpointsSection privateEndpoints={resource.privateEndpoints} />
              </div>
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

interface PrivateEndpointsSectionProps {
  privateEndpoints: {
    commercial?: PrivateEndpointConfig;
    government?: PrivateEndpointConfig;
    china?: PrivateEndpointConfig;
  };
}

function PrivateEndpointsSection({ privateEndpoints }: PrivateEndpointsSectionProps) {
  const availableTabs = [];
  if (privateEndpoints.commercial) availableTabs.push("commercial");
  if (privateEndpoints.government) availableTabs.push("government");
  if (privateEndpoints.china) availableTabs.push("china");

  const [activeTab, setActiveTab] = useState(availableTabs[0] || "commercial");

  const getConfig = (tab: string): PrivateEndpointConfig | undefined => {
    switch (tab) {
      case "commercial": return privateEndpoints.commercial;
      case "government": return privateEndpoints.government;
      case "china": return privateEndpoints.china;
      default: return undefined;
    }
  };

  const config = getConfig(activeTab);
  if (!config) return null;

  return (
    <div className="space-y-3">
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="w-full justify-start">
          {privateEndpoints.commercial && <TabsTrigger value="commercial" className="text-xs">Commercial</TabsTrigger>}
          {privateEndpoints.government && <TabsTrigger value="government" className="text-xs">Government</TabsTrigger>}
          {privateEndpoints.china && <TabsTrigger value="china" className="text-xs">China</TabsTrigger>}
        </TabsList>
      </Tabs>

      <div className="space-y-3">
        <div>
          <h4 className="font-medium text-sm mb-1">Sub-Resource Names</h4>
          <div className="flex flex-wrap gap-1">
            {config.subResourceNames.map((name) => (
              <Badge key={name} variant="secondary" className="font-mono text-xs">{name}</Badge>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-medium text-sm mb-1">Private DNS Zone Names</h4>
          <div className="flex flex-wrap gap-1">
            {config.privateDnsZoneNames.map((name) => (
              <Badge key={name} variant="secondary" className="font-mono text-xs">{name}</Badge>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-medium text-sm mb-1">Public DNS Zone Forwarders</h4>
          <div className="flex flex-wrap gap-1">
            {config.publicDnsZoneForwarders.map((name) => (
              <Badge key={name} variant="secondary" className="font-mono text-xs">{name}</Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
