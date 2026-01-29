"use client";

import { Share2, Maximize2, ZoomIn, ZoomOut, MessageCircle, MoreHorizontal } from "lucide-react";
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
    const title = cloudProvider === "azure" ? "Azure Atlas | BITSUMMIT" : "AWS Atlas | BITSUMMIT";
    const text = cloudProvider === "azure"
      ? "Explore Azure services with Azure Atlas"
      : "Explore AWS services with AWS Atlas";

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

  const searchPlaceholder = cloudProvider === "azure"
    ? "Search Azure resources..."
    : "Search AWS resources...";

  const expertLabel = cloudProvider === "azure"
    ? "Talk to Azure Expert"
    : "Talk to AWS Expert";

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

  return (
    <div className="flex flex-col gap-3 mb-4">
      {/* Mobile: Search */}
      <div className="w-full md:hidden">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder={searchPlaceholder}
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9 w-full"
          />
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

        {/* Mobile zoom controls */}
        <div className="flex items-center gap-1 border rounded-md px-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => onZoomChange(Math.max(0.5, zoomLevel - 0.1))}
            disabled={zoomLevel <= 0.5}
          >
            <ZoomOut className="h-4 w-4" />
          </Button>
          <span className="text-xs text-muted-foreground w-8 text-center">
            {Math.round(zoomLevel * 100)}%
          </span>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => onZoomChange(Math.min(1.5, zoomLevel + 0.1))}
            disabled={zoomLevel >= 1.5}
          >
            <ZoomIn className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Desktop: Original layout */}
      <div className="hidden md:flex items-center gap-3">
        {/* Left - Share and Talk to Expert */}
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
              <Button variant="outline" size="sm" onClick={handleTalkToExpert}>
                <MessageCircle className="h-4 w-4 mr-2" />
                {expertLabel}
              </Button>
            </TooltipTrigger>
            <TooltipContent>Contact BITSUMMIT {cloudProvider === "azure" ? "Azure" : "AWS"} experts</TooltipContent>
          </Tooltip>
        </TooltipProvider>

        {/* Center - Search */}
        <div className="flex-1 flex justify-center">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder={searchPlaceholder}
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-9 w-full"
            />
          </div>
        </div>

        {/* Right - Zoom and Fullscreen */}
        <TooltipProvider>
          <div className="flex items-center gap-1 border rounded-md px-1">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => onZoomChange(Math.max(0.5, zoomLevel - 0.1))}
                  disabled={zoomLevel <= 0.5}
                >
                  <ZoomOut className="h-4 w-4" />
                  <span className="sr-only">Zoom out</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>Zoom out</TooltipContent>
            </Tooltip>

            <span className="text-xs text-muted-foreground w-10 text-center">
              {Math.round(zoomLevel * 100)}%
            </span>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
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
    </div>
  );
}
