"use client";

import { Moon, Sun, Github, Linkedin } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function Header() {
  const { theme, setTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-primary">
              <span className="text-xs font-bold text-primary-foreground">BS</span>
            </div>
            <span className="font-semibold text-lg hidden sm:inline-block">BITSUMMIT</span>
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <h1 className="text-xl font-bold hidden md:flex items-center gap-2">
            <svg
              className="h-8 w-8"
              viewBox="0 0 96 96"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient
                  id="azure-gradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#0078D4" />
                  <stop offset="100%" stopColor="#00BCF2" />
                </linearGradient>
              </defs>
              <path
                fill="url(#azure-gradient)"
                d="M33.338 6.544h26.038l-27.03 80.087a4.152 4.152 0 0 1-3.933 2.824H8.149a4.145 4.145 0 0 1-3.928-5.47L29.404 9.368a4.152 4.152 0 0 1 3.934-2.825zm53.796 62.96H41.81a1.73 1.73 0 0 0-1.18 2.992l28.726 27.082a4.152 4.152 0 0 0 2.85 1.13h22.907L87.134 69.504zM33.338 6.544L74.046 89.455a4.152 4.152 0 0 1-3.933 5.47H26.413c-1.727 0-3.24-1.087-3.802-2.697L0.222 11.868a4.152 4.152 0 0 1 3.933-5.324h29.183z"
              />
            </svg>
            The Azure Periodic Table
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" asChild>
            <Link
              href="https://github.com/bitsummit"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="h-5 w-5" />
              <span className="sr-only">GitHub</span>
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
