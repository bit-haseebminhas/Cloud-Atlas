"use client";

import { Moon, Sun, Globe, Linkedin } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { CloudProvider } from "@/types/resource";
import { CloudSwitcher } from "@/components/cloud-switcher";

interface HeaderProps {
  cloudProvider?: CloudProvider;
  onCloudChange?: (cloud: CloudProvider) => void;
}

export function Header({ cloudProvider, onCloudChange }: HeaderProps) {
  const { theme, setTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center px-4 w-full">
        {/* Left - Logo */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <Link href="/" className="flex items-center gap-2">
            {/* Light mode logo */}
            <img
              src="/logos/bitsummit-icon.svg"
              alt="BITSUMMIT"
              width={32}
              height={32}
              className="block dark:hidden"
            />
            {/* Dark mode logo */}
            <img
              src="/logos/bitsummit-icon-white.svg"
              alt="BITSUMMIT"
              width={32}
              height={32}
              className="hidden dark:block"
            />
            <span className="font-semibold text-lg hidden sm:inline-block">BITSUMMIT</span>
          </Link>
        </div>

        {/* Center - Cloud Switcher */}
        {cloudProvider && onCloudChange && (
          <div className="flex-1 flex justify-center">
            <CloudSwitcher
              currentCloud={cloudProvider}
              onCloudChange={onCloudChange}
            />
          </div>
        )}

        {/* Right - Actions */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <Button variant="ghost" size="icon" asChild>
            <Link
              href="https://www.bitsummit.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Globe className="h-5 w-5" />
              <span className="sr-only">Website</span>
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link
              href="https://linkedin.com/company/bitsummit"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin className="h-5 w-5" />
              <span className="sr-only">LinkedIn</span>
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
