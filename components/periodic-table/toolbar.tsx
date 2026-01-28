"use client";

import { Share2, Download, Maximize2, ZoomIn, ZoomOut, MessageCircle } from "lucide-react";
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
import html2canvas from "html2canvas";
import { useState } from "react";

interface ToolbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: Category | null;
  onCategoryChange: (category: Category | null) => void;
  zoomLevel: number;
  onZoomChange: (zoom: number) => void;
}

export function Toolbar({
  searchQuery,
  onSearchChange,
  zoomLevel,
  onZoomChange,
}: ToolbarProps) {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: "Azure Atlas | BITSUMMIT",
        text: "Explore Azure services with Azure Atlas",
        url: window.location.href,
      });
    } else {
      await navigator.clipboard.writeText(window.location.href);
    }
  };

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      // Find the grid element to capture
      const gridElement = document.querySelector('[data-grid="azure-atlas"]') as HTMLElement;
      if (!gridElement) {
        // Fallback to main content if grid not found
        const mainContent = document.querySelector('main') as HTMLElement;
        if (!mainContent) return;

        const canvas = await html2canvas(mainContent, {
          backgroundColor: '#0f172a',
          scale: 2,
        });

        const link = document.createElement('a');
        link.download = 'azure-atlas.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
      } else {
        const canvas = await html2canvas(gridElement, {
          backgroundColor: '#0f172a',
          scale: 2,
        });

        const link = document.createElement('a');
        link.download = 'azure-atlas.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
      }
    } catch (error) {
      console.error('Download failed:', error);
    } finally {
      setIsDownloading(false);
    }
  };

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
    <div className="flex items-center gap-3 mb-4">
      {/* Left - Share, Download, and Talk to Expert */}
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
            <Button
              variant="outline"
              size="sm"
              onClick={handleDownload}
              disabled={isDownloading}
            >
              <Download className="h-4 w-4 mr-2" />
              {isDownloading ? 'Downloading...' : 'Download'}
            </Button>
          </TooltipTrigger>
          <TooltipContent>Export as image</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline" size="sm" onClick={handleTalkToExpert}>
              <MessageCircle className="h-4 w-4 mr-2" />
              Talk to Azure Expert
            </Button>
          </TooltipTrigger>
          <TooltipContent>Contact BITSUMMIT Azure experts</TooltipContent>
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
  );
}
