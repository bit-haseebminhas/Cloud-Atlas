"use client";

import { Share2, Download, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Search } from "./search";
import { CategoryFilter } from "./category-filter";
import { Category, CATEGORIES } from "@/types/resource";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface ToolbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategories: Category[];
  onCategoriesChange: (categories: Category[]) => void;
}

export function Toolbar({
  searchQuery,
  onSearchChange,
  selectedCategories,
  onCategoriesChange,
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
      // TODO: Add toast notification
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
    <div className="flex flex-wrap items-center gap-3 mb-6">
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

      <div className="flex-1" />

      <Search value={searchQuery} onChange={onSearchChange} />

      <CategoryFilter
        selectedCategories={selectedCategories}
        onChange={onCategoriesChange}
      />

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
