import { Header } from "@/components/layout/header";
import { PeriodicTableGrid } from "@/components/periodic-table/grid";
import { getAllResources } from "@/lib/resources";

export default function Home() {
  const resources = getAllResources();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-2 sm:px-4 py-4 sm:py-8">
        <div className="text-center mb-4 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 flex items-center justify-center gap-2 sm:gap-3">
            <img
              src="/logos/microsoft-azure.svg"
              alt="Microsoft Azure"
              className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12"
            />
            Azure Atlas
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-2">
            Bringing together core Azure content to supercharge your
            productivity. Explore naming conventions, code examples, and more.
          </p>
        </div>

        <PeriodicTableGrid resources={resources} />
      </main>

      <footer className="border-t py-4 sm:py-6 text-center text-xs sm:text-sm text-muted-foreground px-4">
        <p className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-0">
          <span>
            Built by{" "}
            <a
              href="https://www.bitsummit.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary hover:underline"
            >
              BITSUMMIT
            </a>
          </span>
          <span className="hidden sm:inline">{" "}|{" "}</span>
          <span>Azure, Cloud & Data Analytics Consulting</span>
          <span className="hidden sm:inline">{" "}|{" "}</span>
          <a
            href="https://www.bitsummit.com/contact"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary hover:underline"
          >
            Contact Us
          </a>
        </p>
      </footer>
    </div>
  );
}
