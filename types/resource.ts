// Cloud Provider Types
export type CloudProvider = "azure" | "aws" | "gcp";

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
  | "management"
  | "security"
  | "business-apps";

export interface NamingInfo {
  convention: string;
  length: string;
  validCharacters: string;
  scope: string;
}

// Azure-specific references
export interface AzureReferences {
  microsoftLearn?: string;
  pricing?: string;
  terraformDocs?: string;
  bicepDocs?: string;
  armDocs?: string;
}

// AWS-specific references
export interface AwsReferences {
  awsDocs?: string;
  pricing?: string;
  terraformDocs?: string;
  cloudformationDocs?: string;
  cdkDocs?: string;
}

// Azure-specific code examples
export interface AzureCodeExamples {
  terraform?: string;
  bicep?: string;
  arm?: string;
}

// AWS-specific code examples
export interface AwsCodeExamples {
  terraform?: string;
  cloudformation?: string;
  cdk?: string;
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

// AWS VPC Endpoint configuration
export interface VpcEndpointConfig {
  serviceName: string;
  endpointType: "Interface" | "Gateway" | "GatewayLoadBalancer";
  privateDnsEnabled?: boolean;
}

// Azure utilities
export interface AzureUtilities {
  portalUrl?: string;
  cloudShellCommand?: string;
}

// AWS utilities
export interface AwsUtilities {
  consoleUrl?: string;
  cliCommand?: string;
}

// GCP-specific references
export interface GcpReferences {
  googleCloudDocs?: string;
  pricing?: string;
  terraformDocs?: string;
  deploymentManagerDocs?: string;
}

// GCP-specific code examples
export interface GcpCodeExamples {
  terraform?: string;
  deploymentManager?: string;
}

// GCP utilities
export interface GcpUtilities {
  consoleUrl?: string;
  gcloudCommand?: string;
}

// Base resource interface (shared fields)
export interface BaseResource {
  id: string;
  name: string;
  prefix: string;
  category: Category;
  icon: string;
  description: string;
  suggestedQuestions: string[];
}

// Azure Resource (existing, with cloudProvider)
export interface AzureResource extends BaseResource {
  cloudProvider: "azure";
  namespace: string;
  naming: NamingInfo;
  references: AzureReferences;
  code: AzureCodeExamples;
  utilities?: AzureUtilities;
  privateEndpoints?: PrivateEndpoints;
}

// AWS Resource (new)
export interface AwsResource extends BaseResource {
  cloudProvider: "aws";
  serviceNamespace: string; // e.g., "AWS::EC2::Instance"
  arnPattern?: string; // e.g., "arn:aws:ec2:{region}:{account}:instance/{id}"
  naming: NamingInfo;
  references: AwsReferences;
  code: AwsCodeExamples;
  utilities?: AwsUtilities;
  vpcEndpoints?: VpcEndpointConfig;
}

// GCP Resource
export interface GcpResource extends BaseResource {
  cloudProvider: "gcp";
  serviceId: string; // e.g., "compute.googleapis.com"
  resourcePattern?: string; // e.g., "projects/{project}/zones/{zone}/instances/{instance}"
  naming: NamingInfo;
  references: GcpReferences;
  code: GcpCodeExamples;
  utilities?: GcpUtilities;
}

// Union type for any cloud resource
export type CloudResource = AzureResource | AwsResource | GcpResource;

// Legacy type alias for backward compatibility
export type References = AzureReferences;
export type CodeExamples = AzureCodeExamples;
export type Utilities = AzureUtilities;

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
  {
    id: "security",
    name: "Security",
    color: "#be123c",
    bgClass: "bg-rose-700",
    textClass: "text-white",
  },
  {
    id: "business-apps",
    name: "Business Apps",
    color: "#0891b2",
    bgClass: "bg-cyan-600",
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
