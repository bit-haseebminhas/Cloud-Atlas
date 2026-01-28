"use client";

import { useState } from "react";
import { AzureResource, getCategoryConfig, PrivateEndpointConfig } from "@/types/resource";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { CodeBlock } from "./code-block";
import { ChatSection } from "./chat-section";
import { ArrowLeft, ExternalLink, Terminal, Calculator } from "lucide-react";
import Link from "next/link";

interface ResourceDetailProps {
  resource: AzureResource;
}

export function ResourceDetail({ resource }: ResourceDetailProps) {
  const category = getCategoryConfig(resource.category);

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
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
          <Badge
            style={{
              backgroundColor: category.color,
              color: "#fff",
            }}
          >
            {category.name}
          </Badge>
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
              <h4 className="font-semibold text-sm mb-1">Namespace and Entity</h4>
              <code className="px-2 py-1 bg-muted rounded text-sm">
                {resource.namespace}
              </code>
            </div>

            <Separator />

            <div>
              <h4 className="font-semibold text-sm mb-2">References</h4>
              <div className="flex flex-wrap gap-2">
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
          </CardContent>
        </Card>

        {/* Private Endpoints Section */}
        {resource.privateEndpoints && (
          <Card>
            <CardHeader>
              <CardTitle>Private Endpoints</CardTitle>
              <p className="text-sm text-muted-foreground">
                Details to successfully deploy private endpoints on Azure.
              </p>
            </CardHeader>
            <CardContent>
              <PrivateEndpointsSection privateEndpoints={resource.privateEndpoints} />
            </CardContent>
          </Card>
        )}
      </div>
    </div>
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
