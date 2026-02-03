"use client";

import { Highlight, themes } from "prism-react-renderer";
import { Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";

interface CodeBlockProps {
  code: string;
  language: string;
}

export function CodeBlock({ code, language }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Map our language names to prism language names
  const languageMap: Record<string, string> = {
    terraform: "hcl",
    bicep: "javascript", // Close enough for syntax highlighting
    arm: "json",
  };

  const prismLanguage = languageMap[language] || language;

  return (
    <div className="relative group rounded-lg border border-border/50 overflow-hidden bg-muted/30">
      {/* Language badge */}
      <div className="absolute top-2 left-3 z-10">
        <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground/70">
          {language}
        </span>
      </div>

      {/* Copy button - always visible on hover */}
      <Button
        variant="secondary"
        size="sm"
        className="absolute right-2 top-2 h-8 px-3 opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-sm"
        onClick={handleCopy}
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-green-500 mr-1.5" />
            <span className="text-xs">Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5 mr-1.5" />
            <span className="text-xs">Copy</span>
          </>
        )}
      </Button>

      <Highlight
        theme={!mounted || resolvedTheme === "dark" ? themes.nightOwl : themes.github}
        code={code.trim()}
        language={prismLanguage as any}
      >
        {({ className, style, tokens, getLineProps, getTokenProps }) => (
          <pre
            className={`${className} p-4 pt-8 overflow-x-auto text-sm font-mono`}
            style={{
              ...style,
              background: "transparent",
              margin: 0,
            }}
          >
            {tokens.map((line, i) => (
              <div key={i} {...getLineProps({ line })} className="table-row">
                <span className="table-cell pr-4 text-right select-none text-muted-foreground/40 text-xs">
                  {i + 1}
                </span>
                <span className="table-cell">
                  {line.map((token, key) => (
                    <span key={key} {...getTokenProps({ token })} />
                  ))}
                </span>
              </div>
            ))}
          </pre>
        )}
      </Highlight>
    </div>
  );
}
