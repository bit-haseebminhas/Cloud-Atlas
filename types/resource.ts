export type Category =
  | "general"
  | "networking"
  | "compute-web"
  | "containers"
  | "databases"
  | "storage"
  | "ai-ml"
  | "analytics-iot"
  | "virtual-desktop"
  | "dev-tools"
  | "integration"
  | "migration"
  | "management";

export interface NamingInfo {
  convention: string;
  length: string;
  validCharacters: string;
  scope: string;
}

export interface References {
  microsoftLearn?: string;
  pricing?: string;
  terraformDocs?: string;
  bicepDocs?: string;
  armDocs?: string;
}

export interface CodeExamples {
  terraform?: string;
  bicep?: string;
  arm?: string;
}

export interface PrivateEndpointConfig {
  subResourceNames: string[];
  privateDnsZoneNames: string[];
  publicDnsZoneForwarders: string[];
}

export interface PrivateEndpoints {
  commercial?: PrivateEndpointConfig;
  government?: PrivateEndpointConfig;
  china?: PrivateEndpointConfig;
}

export interface Utilities {
  portalUrl?: string;
  cloudShellCommand?: string;
}

export interface AzureResource {
  id: string;
  name: string;
  prefix: string;
  category: Category;
  icon: string;
  description: string;
  namespace: string;
  naming: NamingInfo;
  references: References;
  code: CodeExamples;
  suggestedQuestions: string[];
  utilities?: Utilities;
  privateEndpoints?: PrivateEndpoints;
}

export interface CategoryConfig {
  id: Category;
  name: string;
  color: string;
  bgClass: string;
  textClass: string;
}

export const CATEGORIES: CategoryConfig[] = [
  {
    id: "general",
    name: "General",
    color: "#3b82f6",
    bgClass: "bg-blue-500",
    textClass: "text-white",
  },
  {
    id: "networking",
    name: "Networking",
    color: "#f97316",
    bgClass: "bg-orange-500",
    textClass: "text-white",
  },
  {
    id: "compute-web",
    name: "Compute & Web",
    color: "#dc2626",
    bgClass: "bg-red-600",
    textClass: "text-white",
  },
  {
    id: "containers",
    name: "Containers",
    color: "#db2777",
    bgClass: "bg-pink-600",
    textClass: "text-white",
  },
  {
    id: "databases",
    name: "Databases",
    color: "#0d9488",
    bgClass: "bg-teal-600",
    textClass: "text-white",
  },
  {
    id: "storage",
    name: "Storage",
    color: "#7c3aed",
    bgClass: "bg-violet-600",
    textClass: "text-white",
  },
  {
    id: "ai-ml",
    name: "AI & ML",
    color: "#0284c7",
    bgClass: "bg-sky-600",
    textClass: "text-white",
  },
  {
    id: "analytics-iot",
    name: "Analytics & IoT",
    color: "#ca8a04",
    bgClass: "bg-yellow-600",
    textClass: "text-white",
  },
  {
    id: "virtual-desktop",
    name: "Virtual Desktop",
    color: "#9333ea",
    bgClass: "bg-purple-600",
    textClass: "text-white",
  },
  {
    id: "dev-tools",
    name: "Dev Tools",
    color: "#059669",
    bgClass: "bg-emerald-600",
    textClass: "text-white",
  },
  {
    id: "integration",
    name: "Integration",
    color: "#65a30d",
    bgClass: "bg-lime-600",
    textClass: "text-white",
  },
  {
    id: "migration",
    name: "Migration",
    color: "#4f46e5",
    bgClass: "bg-indigo-600",
    textClass: "text-white",
  },
  {
    id: "management",
    name: "Management",
    color: "#475569",
    bgClass: "bg-slate-600",
    textClass: "text-white",
  },
];

export function getCategoryConfig(category: Category): CategoryConfig {
  return (
    CATEGORIES.find((c) => c.id === category) || {
      id: "general",
      name: "General",
      color: "#3b82f6",
      bgClass: "bg-blue-500",
      textClass: "text-white",
    }
  );
}
