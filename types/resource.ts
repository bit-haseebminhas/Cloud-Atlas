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
    color: "#f59e0b",
    bgClass: "bg-amber-500",
    textClass: "text-gray-900",
  },
  {
    id: "compute-web",
    name: "Compute & Web",
    color: "#ef4444",
    bgClass: "bg-red-500",
    textClass: "text-white",
  },
  {
    id: "containers",
    name: "Containers",
    color: "#f97316",
    bgClass: "bg-orange-500",
    textClass: "text-white",
  },
  {
    id: "databases",
    name: "Databases",
    color: "#14b8a6",
    bgClass: "bg-teal-500",
    textClass: "text-white",
  },
  {
    id: "storage",
    name: "Storage",
    color: "#8b5cf6",
    bgClass: "bg-violet-500",
    textClass: "text-white",
  },
  {
    id: "ai-ml",
    name: "AI & ML",
    color: "#0ea5e9",
    bgClass: "bg-sky-500",
    textClass: "text-white",
  },
  {
    id: "analytics-iot",
    name: "Analytics & IoT",
    color: "#eab308",
    bgClass: "bg-yellow-500",
    textClass: "text-gray-900",
  },
  {
    id: "virtual-desktop",
    name: "Virtual Desktop",
    color: "#7c3aed",
    bgClass: "bg-purple-600",
    textClass: "text-white",
  },
  {
    id: "dev-tools",
    name: "Dev Tools",
    color: "#06b6d4",
    bgClass: "bg-cyan-500",
    textClass: "text-white",
  },
  {
    id: "integration",
    name: "Integration",
    color: "#84cc16",
    bgClass: "bg-lime-500",
    textClass: "text-gray-900",
  },
  {
    id: "migration",
    name: "Migration",
    color: "#6366f1",
    bgClass: "bg-indigo-500",
    textClass: "text-white",
  },
  {
    id: "management",
    name: "Management",
    color: "#64748b",
    bgClass: "bg-slate-500",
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
