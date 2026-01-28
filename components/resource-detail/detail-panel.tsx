"use client";

import { AzureResource, getCategoryConfig } from "@/types/resource";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { CodeBlock } from "./code-block";
import { ChatSection } from "./chat-section";
import { ArrowLeft, ExternalLink } from "lucide-react";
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
          Back to Periodic Table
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
                <TabsContent value="terraform">
                  <CodeBlock code={resource.code.terraform} language="terraform" />
                </TabsContent>
              )}

              {resource.code.bicep && (
                <TabsContent value="bicep">
                  <CodeBlock code={resource.code.bicep} language="bicep" />
                </TabsContent>
              )}

              {resource.code.arm && (
                <TabsContent value="arm">
                  <CodeBlock code={resource.code.arm} language="arm" />
                </TabsContent>
              )}
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
