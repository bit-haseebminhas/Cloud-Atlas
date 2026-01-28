import { Header } from "@/components/layout/header";
import { PeriodicTableGrid } from "@/components/periodic-table/grid";
import { getAllResources } from "@/lib/resources";

export default function Home() {
  const resources = getAllResources();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2 flex items-center justify-center gap-3">
            <svg
              className="h-10 w-10 md:h-12 md:w-12"
              viewBox="0 0 96 96"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient
                  id="azure-gradient-hero"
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
                fill="url(#azure-gradient-hero)"
                d="M33.338 6.544h26.038l-27.03 80.087a4.152 4.152 0 0 1-3.933 2.824H8.149a4.145 4.145 0 0 1-3.928-5.47L29.404 9.368a4.152 4.152 0 0 1 3.934-2.825zm53.796 62.96H41.81a1.73 1.73 0 0 0-1.18 2.992l28.726 27.082a4.152 4.152 0 0 0 2.85 1.13h22.907L87.134 69.504zM33.338 6.544L74.046 89.455a4.152 4.152 0 0 1-3.933 5.47H26.413c-1.727 0-3.24-1.087-3.802-2.697L0.222 11.868a4.152 4.152 0 0 1 3.933-5.324h29.183z"
              />
            </svg>
            The Azure Periodic Table
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Bringing together core Azure content to supercharge your
            productivity. Explore naming conventions, code examples, and more.
          </p>
        </div>

        <PeriodicTableGrid resources={resources} />
      </main>

      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        <p>
          Built by{" "}
          <a
            href="https://www.bitsummit.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary hover:underline"
          >
            BITSUMMIT
          </a>{" "}
          | Azure, Cloud & Data Analytics Consulting
        </p>
      </footer>
    </div>
  );
}
