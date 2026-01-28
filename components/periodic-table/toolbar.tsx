"use client";

import { Share2, Download, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Category } from "@/types/resource";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Search } from "lucide-react";

interface ToolbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategories: Category[];
  onCategoriesChange: (categories: Category[]) => void;
}

export function Toolbar({
  searchQuery,
  onSearchChange,
}: ToolbarProps) {
  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: "Azure Periodic Table | BITSUMMIT",
        text: "Explore Azure services with the Azure Periodic Table",
        url: window.location.href,
      });
    } else {
      await navigator.clipboard.writeText(window.location.href);
    }
  };

  const handleDownload = () => {
    // TODO: Implement export to PNG/PDF
    console.log("Download clicked");
  };

  const handleFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      document.documentElement.requestFullscreen();
    }
  };

  return (
    <div className="flex items-center gap-3 mb-4">
      {/* Left - Share and Download */}
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline" size="sm" onClick={handleShare}>
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
          </TooltipTrigger>
          <TooltipContent>Share this page</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline" size="sm" onClick={handleDownload}>
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
          </TooltipTrigger>
          <TooltipContent>Export as image</TooltipContent>
        </Tooltip>
      </TooltipProvider>

      {/* Center - Search */}
      <div className="flex-1 flex justify-center">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search Azure resources..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9 w-full"
          />
        </div>
      </div>

      {/* Right - Fullscreen */}
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline" size="icon" onClick={handleFullscreen}>
              <Maximize2 className="h-4 w-4" />
              <span className="sr-only">Toggle fullscreen</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>Toggle fullscreen</TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
}
