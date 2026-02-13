"use client";

import { Share2, Maximize2, ZoomIn, ZoomOut, MessageCircle, MoreHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Category, CloudProvider } from "@/types/resource";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Search } from "lucide-react";

interface ToolbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: Category | null;
  onCategoryChange: (category: Category | null) => void;
  zoomLevel: number;
  onZoomChange: (zoom: number) => void;
  cloudProvider: CloudProvider;
}

export function Toolbar({
  searchQuery,
  onSearchChange,
  zoomLevel,
  onZoomChange,
  cloudProvider,
}: ToolbarProps) {
  const handleShare = async () => {
    const titles: Record<CloudProvider, string> = {
      azure: "Azure Atlas | BITSUMMIT",
      aws: "AWS Atlas | BITSUMMIT",
      gcp: "GCP Atlas | BITSUMMIT",
    };
    const texts: Record<CloudProvider, string> = {
      azure: "Explore Azure services with Azure Atlas",
      aws: "Explore AWS services with AWS Atlas",
      gcp: "Explore GCP services with GCP Atlas",
    };
    const title = titles[cloudProvider];
    const text = texts[cloudProvider];

    if (navigator.share) {
      await navigator.share({
        title,
        text,
        url: window.location.href,
      });
    } else {
      await navigator.clipboard.writeText(window.location.href);
    }
  };

  const searchPlaceholders: Record<CloudProvider, string> = {
    azure: "Search Azure services...",
    aws: "Search AWS services...",
    gcp: "Search GCP services...",
  };
  const searchPlaceholder = searchPlaceholders[cloudProvider];

  const expertLabels: Record<CloudProvider, string> = {
    azure: "Talk to Azure Expert",
    aws: "Talk to AWS Expert",
    gcp: "Talk to GCP Expert",
  };
  const expertLabel = expertLabels[cloudProvider];

  const handleFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      document.documentElement.requestFullscreen();
    }
  };

  const handleTalkToExpert = () => {
    window.open('https://www.bitsummit.com/contact', '_blank', 'noopener,noreferrer');
  };

  const handleClearSearch = () => {
    onSearchChange("");
  };

  return (
    <div className="flex flex-col gap-3 mb-4">
      {/* Mobile: Search */}
      <div className="w-full md:hidden">
        <div className="relative w-full group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
          <Input
            type="search"
            placeholder={searchPlaceholder}
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9 pr-9 w-full transition-all duration-300 focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
          {searchQuery && (
            <button
              onClick={handleClearSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 flex items-center justify-center rounded-full bg-muted hover:bg-muted-foreground/20 transition-colors"
            >
              <X className="h-3 w-3 text-muted-foreground" />
            </button>
          )}
        </div>
      </div>

      {/* Mobile: Actions row */}
      <div className="flex items-center justify-between gap-2 md:hidden">
        {/* Mobile action buttons */}
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleShare} className="px-2">
            <Share2 className="h-4 w-4" />
            <span className="sr-only">Share</span>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="px-2">
                <MoreHorizontal className="h-4 w-4" />
                <span className="sr-only">More actions</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem onClick={handleTalkToExpert}>
                <MessageCircle className="h-4 w-4 mr-2" />
                {expertLabel}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleFullscreen}>
                <Maximize2 className="h-4 w-4 mr-2" />
                Fullscreen
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Mobile zoom controls - pill style */}
        <div className="flex items-center bg-muted/50 rounded-lg p-1 border border-border/50">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 rounded-md hover:bg-background"
            onClick={() => onZoomChange(Math.max(0.5, zoomLevel - 0.1))}
            disabled={zoomLevel <= 0.5}
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </Button>
          <span className="text-xs font-medium text-muted-foreground w-9 text-center tabular-nums font-mono">
            {Math.round(zoomLevel * 100)}%
          </span>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 rounded-md hover:bg-background"
            onClick={() => onZoomChange(Math.min(1.5, zoomLevel + 0.1))}
            disabled={zoomLevel >= 1.5}
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      {/* Desktop: Wireframe-matching layout */}
      <div className="hidden md:flex items-center justify-between gap-4" style={{ width: "100%" }}>
        {/* Left - Search */}
        <div className="relative flex-1 max-w-md group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
          <Input
            type="search"
            placeholder={searchPlaceholder}
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-11 pr-9 h-11 w-full rounded-xl bg-muted/30 border-border/50 transition-all duration-200 focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-muted/50"
          />
          {searchQuery && (
            <button
              onClick={handleClearSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 flex items-center justify-center rounded-full bg-muted hover:bg-muted-foreground/20 transition-colors"
              aria-label="Clear search"
            >
              <X className="h-3 w-3 text-muted-foreground" />
            </button>
          )}
        </div>

        {/* Right - Actions */}
        <div className="flex items-center gap-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleShare}
                  className="h-10 px-4 rounded-lg bg-muted/30 border-border/50 hover:bg-muted/50 transition-all duration-200"
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </TooltipTrigger>
              <TooltipContent>Share this page</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  size="sm"
                  onClick={handleTalkToExpert}
                  className="h-10 px-4 rounded-lg bg-[#0078D4] hover:bg-[#0066b8] text-white shadow-md hover:shadow-lg transition-all duration-200"
                  style={{
                    boxShadow: "0 4px 12px rgba(0, 120, 212, 0.3)"
                  }}
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Talk to Expert
                </Button>
              </TooltipTrigger>
              <TooltipContent>Contact BITSUMMIT {{ azure: "Azure", aws: "AWS", gcp: "GCP" }[cloudProvider]} experts</TooltipContent>
            </Tooltip>

            {/* Zoom controls */}
            <div className="flex items-center bg-muted/30 rounded-lg p-1 border border-border/50">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 rounded-md hover:bg-muted/80"
                    onClick={() => onZoomChange(Math.max(0.5, zoomLevel - 0.1))}
                    disabled={zoomLevel <= 0.5}
                  >
                    <ZoomOut className="h-4 w-4" />
                    <span className="sr-only">Zoom out</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Zoom out</TooltipContent>
              </Tooltip>

              <span className="text-xs font-medium text-muted-foreground w-12 text-center tabular-nums font-mono">
                {Math.round(zoomLevel * 100)}%
              </span>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 rounded-md hover:bg-muted/80"
                    onClick={() => onZoomChange(Math.min(1.5, zoomLevel + 0.1))}
                    disabled={zoomLevel >= 1.5}
                  >
                    <ZoomIn className="h-4 w-4" />
                    <span className="sr-only">Zoom in</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Zoom in</TooltipContent>
              </Tooltip>
            </div>
          </TooltipProvider>
        </div>
      </div>
    </div>
  );
}
