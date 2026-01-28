"use client";

import { AzureResource, getCategoryConfig } from "@/types/resource";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { ChatSection } from "./chat-section";
import { ExternalLink, X } from "lucide-react";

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

          {/* Chat Section */}
          <ChatSection resource={resource} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
