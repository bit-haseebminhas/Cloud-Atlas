// Script to generate comprehensive Azure resources data
const fs = require('fs');
const path = require('path');

const defaultQuestions = [
  "What are the key features of this service?",
  "What are some common CLI commands to work with this service?",
  "Can you show me how to deploy this with Terraform?",
  "What is the pricing model of this service?"
];

const resources = [
  // GENERAL
  { id: "management-group", name: "Management Group", prefix: "mg-", category: "general", length: "1-90", namespace: "Microsoft.Management/managementGroups", description: "Azure Management Groups provide a level of scope above subscriptions for organizing and applying governance." },
  { id: "subscriptions", name: "Subscriptions", prefix: "sub-", category: "general", length: "1-90", namespace: "Microsoft.Subscription/subscriptions", description: "Subscriptions act as a billing unit and provide resource administration capabilities." },
  { id: "resource-group", name: "Resource Group", prefix: "rg-", category: "general", length: "1-90", namespace: "Microsoft.Resources/resourceGroups", description: "Logical containers for resources deployed within an Azure subscription." },
  { id: "managed-identity", name: "Managed Identity", prefix: "id-", category: "general", length: "3-128", namespace: "Microsoft.ManagedIdentity/userAssignedIdentities", description: "Provides Azure services with an automatically managed identity in Azure AD." },
  { id: "policy-initiative", name: "Policy Initiative", prefix: "set-", category: "general", length: "1-64", namespace: "Microsoft.Authorization/policySetDefinitions", description: "Collections of policy definitions grouped together for simplified management." },
  { id: "policy-definition", name: "Policy Definition", prefix: "def-", category: "general", length: "1-64", namespace: "Microsoft.Authorization/policyDefinitions", description: "Rules that enforce organizational standards and assess compliance." },

  // NETWORKING
  { id: "application-gateway", name: "Application Gateway", prefix: "agw-", category: "networking", length: "1-80", namespace: "Microsoft.Network/applicationGateways", description: "Web traffic load balancer that enables you to manage traffic to web applications." },
  { id: "app-security-group", name: "App Security Group", prefix: "asg-", category: "networking", length: "1-80", namespace: "Microsoft.Network/applicationSecurityGroups", description: "Group VMs and define network security policies based on applications." },
  { id: "front-door", name: "Front Door", prefix: "fd-", category: "networking", length: "5-64", namespace: "Microsoft.Network/frontDoors", description: "Scalable and secure entry point for fast delivery of global web applications." },
  { id: "network-watcher", name: "Network Watcher", prefix: "nw-", category: "networking", length: "1-80", namespace: "Microsoft.Network/networkWatchers", description: "Regional service for monitoring and diagnosing network conditions." },
  { id: "subnet", name: "Subnet", prefix: "snet-", category: "networking", length: "1-80", namespace: "Microsoft.Network/virtualNetworks/subnets", description: "Range of IP addresses in your VNet for organizing and securing resources." },
  { id: "virtual-network", name: "Virtual Network", prefix: "vnet-", category: "networking", length: "2-64", namespace: "Microsoft.Network/virtualNetworks", description: "Fundamental building block for private networks in Azure." },
  { id: "private-endpoint", name: "Private Endpoint", prefix: "pep-", category: "networking", length: "1-80", namespace: "Microsoft.Network/privateEndpoints", description: "Network interface connecting privately and securely to a service." },
  { id: "vnet-peering", name: "VNet Peering", prefix: "peer-", category: "networking", length: "1-80", namespace: "Microsoft.Network/virtualNetworks/virtualNetworkPeerings", description: "Connect virtual networks seamlessly through the Azure backbone." },
  { id: "public-ip", name: "Public IP Address", prefix: "pip-", category: "networking", length: "1-80", namespace: "Microsoft.Network/publicIPAddresses", description: "Enable inbound and outbound connectivity for Azure resources." },
  { id: "virtual-wan", name: "Virtual WAN", prefix: "vwan-", category: "networking", length: "1-80", namespace: "Microsoft.Network/virtualWans", description: "Networking service providing optimized branch connectivity to Azure." },
  { id: "expressroute-circuit", name: "ExpressRoute Circuit", prefix: "erc-", category: "networking", length: "1-80", namespace: "Microsoft.Network/expressRouteCircuits", description: "Private connection between on-premises and Microsoft cloud services." },
  { id: "load-balancer-external", name: "Load Balancer (External)", prefix: "lbe-", category: "networking", length: "1-80", namespace: "Microsoft.Network/loadBalancers", description: "Distribute incoming internet traffic to backend VMs." },
  { id: "load-balancer-internal", name: "Load Balancer (Internal)", prefix: "lbi-", category: "networking", length: "1-80", namespace: "Microsoft.Network/loadBalancers", description: "Distribute traffic within a virtual network." },
  { id: "public-ip-prefix", name: "Public IP Prefix", prefix: "ippre-", category: "networking", length: "1-80", namespace: "Microsoft.Network/publicIPPrefixes", description: "Reserved range of static public IP addresses." },
  { id: "vpn-gateway", name: "VPN Gateway", prefix: "vpng-", category: "networking", length: "1-80", namespace: "Microsoft.Network/virtualNetworkGateways", description: "Send encrypted traffic between Azure VNet and on-premises." },
  { id: "expressroute-connection", name: "ExpressRoute Connection", prefix: "gc-", category: "networking", length: "1-80", namespace: "Microsoft.Network/connections", description: "Connection between ExpressRoute circuit and virtual network." },
  { id: "route-filter", name: "Route Filter", prefix: "rule-", category: "networking", length: "1-80", namespace: "Microsoft.Network/routeFilters", description: "Control which routes are advertised through Microsoft peering." },
  { id: "route-filter-rule", name: "Route Filter Rule", prefix: "rf-", category: "networking", length: "1-80", namespace: "Microsoft.Network/routeFilters/routeFilterRules", description: "Individual rule within a route filter." },
  { id: "vpn-connection", name: "VPN Connection", prefix: "vcn-", category: "networking", length: "1-80", namespace: "Microsoft.Network/connections", description: "Connection resource for VPN gateway." },
  { id: "dns-zone", name: "DNS Zone", prefix: "dnsz-", category: "networking", length: "1-63", namespace: "Microsoft.Network/dnsZones", description: "Host DNS records for a domain in Azure." },
  { id: "local-network-gateway", name: "Local Network Gateway", prefix: "lgw-", category: "networking", length: "1-80", namespace: "Microsoft.Network/localNetworkGateways", description: "Represents on-premises VPN device for site-to-site connections." },
  { id: "route-table", name: "Route Table", prefix: "rt-", category: "networking", length: "1-80", namespace: "Microsoft.Network/routeTables", description: "Contains routes that direct network traffic within subnets." },
  { id: "vpn-site", name: "VPN Site", prefix: "vst-", category: "networking", length: "1-80", namespace: "Microsoft.Network/vpnSites", description: "Represents physical branch location in Virtual WAN." },
  { id: "private-dns-zone", name: "Private DNS Zone", prefix: "pdnsz-", category: "networking", length: "1-63", namespace: "Microsoft.Network/privateDnsZones", description: "Provide name resolution for VMs within and between VNets." },
  { id: "nat-gateway", name: "NAT Gateway", prefix: "ngw-", category: "networking", length: "1-80", namespace: "Microsoft.Network/natGateways", description: "Outbound-only NAT service for virtual networks." },
  { id: "service-endpoint-policy", name: "Service Endpoint Policy", prefix: "se-", category: "networking", length: "1-80", namespace: "Microsoft.Network/serviceEndpointPolicies", description: "Filter VNet traffic to Azure services." },
  { id: "virtual-network-gateway", name: "Virtual Network Gateway", prefix: "vgw-", category: "networking", length: "1-80", namespace: "Microsoft.Network/virtualNetworkGateways", description: "VPN or ExpressRoute gateway for VNet connectivity." },
  { id: "azure-firewall", name: "Azure Firewall", prefix: "afw-", category: "networking", length: "1-80", namespace: "Microsoft.Network/azureFirewalls", description: "Cloud-native network security service." },
  { id: "network-interface", name: "Network Interface", prefix: "nic-", category: "networking", length: "1-80", namespace: "Microsoft.Network/networkInterfaces", description: "Interconnection between a VM and underlying VNet." },
  { id: "traffic-manager", name: "Traffic Manager", prefix: "traf-", category: "networking", length: "1-63", namespace: "Microsoft.Network/trafficManagerProfiles", description: "DNS-based traffic load balancer for global distribution." },
  { id: "web-app-firewall", name: "Web App Firewall Policy", prefix: "waf-", category: "networking", length: "1-80", namespace: "Microsoft.Network/ApplicationGatewayWebApplicationFirewallPolicies", description: "Centralized protection for web applications." },
  { id: "firewall-policy", name: "Firewall Policy", prefix: "afwp-", category: "networking", length: "1-80", namespace: "Microsoft.Network/firewallPolicies", description: "Global resource containing security rules for Azure Firewall." },
  { id: "network-security-group", name: "Network Security Group", prefix: "nsg-", category: "networking", length: "1-80", namespace: "Microsoft.Network/networkSecurityGroups", description: "Filter network traffic to and from Azure resources." },
  { id: "user-defined-route", name: "User Defined Route", prefix: "udr-", category: "networking", length: "1-80", namespace: "Microsoft.Network/routeTables/routes", description: "Custom routes in a route table." },
  { id: "waf-rule-group", name: "WAF Policy Rule Group", prefix: "wafrg-", category: "networking", length: "1-80", namespace: "Microsoft.Network/ApplicationGatewayWebApplicationFirewallPolicies", description: "Group of rules in a WAF policy." },
  { id: "cdn-profile", name: "CDN Profile", prefix: "cdnp-", category: "networking", length: "1-260", namespace: "Microsoft.Cdn/profiles", description: "Collection of CDN endpoints sharing configuration." },
  { id: "front-door-firewall", name: "Front Door Firewall Policy", prefix: "fdfp-", category: "networking", length: "1-128", namespace: "Microsoft.Network/FrontDoorWebApplicationFirewallPolicies", description: "WAF policy for Azure Front Door." },
  { id: "cdn-endpoint", name: "CDN Endpoint", prefix: "cdne-", category: "networking", length: "1-50", namespace: "Microsoft.Cdn/profiles/endpoints", description: "Entry point for CDN content delivery." },
  { id: "bastion", name: "Bastion", prefix: "bas-", category: "networking", length: "1-80", namespace: "Microsoft.Network/bastionHosts", description: "Fully managed PaaS service for secure RDP/SSH access to VMs." },
  { id: "nsg-security-rule", name: "NSG Security Rules", prefix: "nsgsr-", category: "networking", length: "1-80", namespace: "Microsoft.Network/networkSecurityGroups/securityRules", description: "Individual security rules within an NSG." },

  // COMPUTE & WEB
  { id: "app-service-environment", name: "App Service Environment", prefix: "ase-", category: "compute-web", length: "2-60", namespace: "Microsoft.Web/hostingEnvironments", description: "Fully isolated and dedicated environment for running App Service apps." },
  { id: "app-service-plan", name: "App Service Plan", prefix: "asp-", category: "compute-web", length: "1-40", namespace: "Microsoft.Web/serverFarms", description: "Defines compute resources for a web app to run." },
  { id: "app-service", name: "App Service", prefix: "app-", category: "compute-web", length: "2-60", namespace: "Microsoft.Web/sites", description: "HTTP-based service for hosting web applications and REST APIs." },
  { id: "availability-set", name: "Availability Set", prefix: "avail-", category: "compute-web", length: "1-80", namespace: "Microsoft.Compute/availabilitySets", description: "Logical grouping of VMs for redundancy and availability." },
  { id: "static-web-app", name: "Static Web App", prefix: "stapp-", category: "compute-web", length: "2-60", namespace: "Microsoft.Web/staticSites", description: "Automatically builds and deploys full stack web apps from a repository." },
  { id: "function-app", name: "Function App", prefix: "func-", category: "compute-web", length: "2-60", namespace: "Microsoft.Web/sites", description: "Event-driven serverless compute platform." },
  { id: "shared-image-gallery", name: "Shared Image Gallery", prefix: "gal", category: "compute-web", length: "1-80", namespace: "Microsoft.Compute/galleries", description: "Repository for managing and sharing VM images." },
  { id: "vm-scale-set", name: "VM Scale Set", prefix: "vmss-", category: "compute-web", length: "1-64", namespace: "Microsoft.Compute/virtualMachineScaleSets", description: "Create and manage a group of identical load balanced VMs." },
  { id: "virtual-machine", name: "Virtual Machine", prefix: "vm", category: "compute-web", length: "1-15", namespace: "Microsoft.Compute/virtualMachines", description: "On-demand, scalable computing resource." },
  { id: "virtual-machine-linux", name: "Virtual Machine (Linux)", prefix: "vml", category: "compute-web", length: "1-64", namespace: "Microsoft.Compute/virtualMachines", description: "Linux-based virtual machine." },
  { id: "virtual-machine-windows", name: "Virtual Machine (Windows)", prefix: "vmw", category: "compute-web", length: "1-15", namespace: "Microsoft.Compute/virtualMachines", description: "Windows-based virtual machine." },
  { id: "managed-disk", name: "Managed Disk", prefix: "disk-", category: "compute-web", length: "1-80", namespace: "Microsoft.Compute/disks", description: "Block-level storage volumes managed by Azure." },
  { id: "os-disk", name: "OS Disk", prefix: "osdisk-", category: "compute-web", length: "1-80", namespace: "Microsoft.Compute/disks", description: "Disk containing the operating system for a VM." },
  { id: "snapshot", name: "Snapshot", prefix: "snap-", category: "compute-web", length: "1-80", namespace: "Microsoft.Compute/snapshots", description: "Read-only copy of a managed disk at a point in time." },

  // CONTAINERS
  { id: "aks-cluster", name: "AKS Cluster", prefix: "aks-", category: "containers", length: "1-63", namespace: "Microsoft.ContainerService/managedClusters", description: "Managed Kubernetes service for container orchestration." },
  { id: "container-registry", name: "Container Registry", prefix: "cr", category: "containers", length: "5-50", namespace: "Microsoft.ContainerRegistry/registries", description: "Private Docker registry service for container images." },
  { id: "container-instance", name: "Container Instance", prefix: "ci", category: "containers", length: "1-63", namespace: "Microsoft.ContainerInstance/containerGroups", description: "Run containers without managing servers." },
  { id: "container-app", name: "Container App", prefix: "ca-", category: "containers", length: "2-32", namespace: "Microsoft.App/containerApps", description: "Serverless container platform for microservices." },
  { id: "container-app-env", name: "Container App Environment", prefix: "cas-", category: "containers", length: "2-32", namespace: "Microsoft.App/managedEnvironments", description: "Secure boundary around groups of container apps." },
  { id: "arc-kubernetes", name: "Arc Enabled Kubernetes", prefix: "arck-", category: "containers", length: "1-63", namespace: "Microsoft.Kubernetes/connectedClusters", description: "Manage Kubernetes clusters anywhere with Azure Arc." },
  { id: "arc-server", name: "Arc Enabled Server", prefix: "arcs-", category: "containers", length: "1-15", namespace: "Microsoft.HybridCompute/machines", description: "Manage servers outside Azure with Azure Arc." },

  // DATABASES
  { id: "cosmosdb", name: "Cosmos DB Account", prefix: "cosmos-", category: "databases", length: "3-44", namespace: "Microsoft.DocumentDB/databaseAccounts", description: "Globally distributed, multi-model database service." },
  { id: "sql-server", name: "SQL Server", prefix: "sql-", category: "databases", length: "1-63", namespace: "Microsoft.Sql/servers", description: "Managed SQL Server database engine." },
  { id: "sql-database", name: "SQL Database", prefix: "sqldb-", category: "databases", length: "1-128", namespace: "Microsoft.Sql/servers/databases", description: "Fully managed relational database with auto-scale." },
  { id: "mysql-database", name: "MySQL Database", prefix: "mysqldb-", category: "databases", length: "1-63", namespace: "Microsoft.DBforMySQL/servers", description: "Managed MySQL database service." },
  { id: "postgresql-database", name: "PostgreSQL Database", prefix: "psqldb-", category: "databases", length: "1-63", namespace: "Microsoft.DBforPostgreSQL/servers", description: "Managed PostgreSQL database service." },
  { id: "sql-stretch-database", name: "SQL Stretch Database", prefix: "sqlstrdb-", category: "databases", length: "1-128", namespace: "Microsoft.Sql/servers/databases", description: "Stretch warm and cold data to Azure." },
  { id: "sql-managed-instance", name: "SQL Managed Instance", prefix: "sqlmi-", category: "databases", length: "1-63", namespace: "Microsoft.Sql/managedInstances", description: "Fully managed SQL Server instance in the cloud." },
  { id: "redis-cache", name: "Azure Cache for Redis", prefix: "redis-", category: "databases", length: "1-63", namespace: "Microsoft.Cache/Redis", description: "In-memory data store for caching and messaging." },
  { id: "mariadb", name: "MariaDB Database", prefix: "maria-", category: "databases", length: "1-63", namespace: "Microsoft.DBforMariaDB/servers", description: "Managed MariaDB database service." },

  // STORAGE
  { id: "storage-account", name: "Storage Account", prefix: "st", category: "storage", length: "3-24", namespace: "Microsoft.Storage/storageAccounts", description: "Durable, highly available, and massively scalable cloud storage." },
  { id: "data-lake-store", name: "Data Lake Store", prefix: "dls", category: "storage", length: "3-24", namespace: "Microsoft.DataLakeStore/accounts", description: "Enterprise-wide hyper-scale repository for big data." },
  { id: "data-lake-analytics", name: "Data Lake Analytics", prefix: "dla", category: "storage", length: "3-24", namespace: "Microsoft.DataLakeAnalytics/accounts", description: "On-demand analytics job service for big data." },
  { id: "storsimple", name: "StorSimple", prefix: "ssimp-", category: "storage", length: "2-50", namespace: "Microsoft.StorSimple/managers", description: "Hybrid cloud storage solution." },

  // AI & ML
  { id: "machine-learning", name: "Machine Learning Workspace", prefix: "mlw-", category: "ai-ml", length: "1-260", namespace: "Microsoft.MachineLearningServices/workspaces", description: "Cloud resource for ML model development and deployment." },
  { id: "openai-service", name: "OpenAI Service", prefix: "oai-", category: "ai-ml", length: "2-64", namespace: "Microsoft.CognitiveServices/accounts", description: "Azure OpenAI Service for advanced language models." },
  { id: "speech-service", name: "Speech Service", prefix: "spch-", category: "ai-ml", length: "2-64", namespace: "Microsoft.CognitiveServices/accounts", description: "Speech-to-text and text-to-speech capabilities." },
  { id: "language-service", name: "Language Service", prefix: "lang-", category: "ai-ml", length: "2-64", namespace: "Microsoft.CognitiveServices/accounts", description: "Natural language understanding capabilities." },
  { id: "face-api", name: "Face API", prefix: "face-", category: "ai-ml", length: "2-64", namespace: "Microsoft.CognitiveServices/accounts", description: "Detect and identify faces in images." },
  { id: "anomaly-detector", name: "Anomaly Detector", prefix: "ad-", category: "ai-ml", length: "2-64", namespace: "Microsoft.CognitiveServices/accounts", description: "Detect anomalies in time series data." },
  { id: "cognitive-search", name: "Cognitive Search", prefix: "srch-", category: "ai-ml", length: "2-60", namespace: "Microsoft.Search/searchServices", description: "AI-powered cloud search service." },
  { id: "bot-service", name: "Bot Service", prefix: "bot-", category: "ai-ml", length: "2-64", namespace: "Microsoft.BotService/botServices", description: "Managed bot development service." },
  { id: "personalizer", name: "Personalizer", prefix: "pers-", category: "ai-ml", length: "2-64", namespace: "Microsoft.CognitiveServices/accounts", description: "AI-powered content personalization." },
  { id: "metrics-advisor", name: "Metrics Advisor", prefix: "ma-", category: "ai-ml", length: "2-64", namespace: "Microsoft.CognitiveServices/accounts", description: "AI service for monitoring metrics and detecting anomalies." },
  { id: "video-indexer", name: "Video Indexer", prefix: "vi-", category: "ai-ml", length: "2-64", namespace: "Microsoft.VideoIndexer/accounts", description: "Extract insights from video and audio content." },
  { id: "immersive-reader", name: "Immersive Reader", prefix: "ir-", category: "ai-ml", length: "2-64", namespace: "Microsoft.CognitiveServices/accounts", description: "Embed text reading and comprehension capabilities." },
  { id: "translator", name: "Translator", prefix: "tran-", category: "ai-ml", length: "2-64", namespace: "Microsoft.CognitiveServices/accounts", description: "Real-time text translation service." },
  { id: "document-intelligence", name: "Document Intelligence", prefix: "doci-", category: "ai-ml", length: "2-64", namespace: "Microsoft.CognitiveServices/accounts", description: "Extract information from documents using AI." },
  { id: "vision-service", name: "Vision Service", prefix: "vis-", category: "ai-ml", length: "2-64", namespace: "Microsoft.CognitiveServices/accounts", description: "Image analysis and computer vision." },
  { id: "content-safety", name: "Content Safety", prefix: "cs-", category: "ai-ml", length: "2-64", namespace: "Microsoft.CognitiveServices/accounts", description: "AI-powered content moderation." },

  // ANALYTICS & IoT
  { id: "analysis-services", name: "Analysis Services", prefix: "as", category: "analytics-iot", length: "3-63", namespace: "Microsoft.AnalysisServices/servers", description: "Enterprise-grade analytics engine as a service." },
  { id: "stream-analytics", name: "Stream Analytics", prefix: "asa-", category: "analytics-iot", length: "3-63", namespace: "Microsoft.StreamAnalytics/streamingjobs", description: "Real-time analytics on streaming data." },
  { id: "event-grid-topic", name: "Event Grid Topic", prefix: "evgt-", category: "analytics-iot", length: "3-50", namespace: "Microsoft.EventGrid/topics", description: "Event routing service with publish-subscribe model." },
  { id: "event-grid-domain", name: "Event Grid Domain", prefix: "evgd-", category: "analytics-iot", length: "3-50", namespace: "Microsoft.EventGrid/domains", description: "Management endpoint for large numbers of Event Grid topics." },
  { id: "event-grid-subscription", name: "Event Grid Subscription", prefix: "egst-", category: "analytics-iot", length: "3-64", namespace: "Microsoft.EventGrid/eventSubscriptions", description: "Subscription to Event Grid topics." },
  { id: "data-explorer", name: "Data Explorer Cluster", prefix: "dec", category: "analytics-iot", length: "4-22", namespace: "Microsoft.Kusto/clusters", description: "Fast, fully managed data analytics service." },
  { id: "data-explorer-database", name: "Data Explorer Database", prefix: "dedb-", category: "analytics-iot", length: "1-260", namespace: "Microsoft.Kusto/clusters/databases", description: "Database within a Data Explorer cluster." },
  { id: "hdinsight-hadoop", name: "HDInsight - Hadoop", prefix: "hadoop-", category: "analytics-iot", length: "3-59", namespace: "Microsoft.HDInsight/clusters", description: "Managed Hadoop cluster for big data processing." },
  { id: "hdinsight-hbase", name: "HDInsight - HBase", prefix: "hbase-", category: "analytics-iot", length: "3-59", namespace: "Microsoft.HDInsight/clusters", description: "Managed HBase cluster for NoSQL database." },
  { id: "hdinsight-kafka", name: "HDInsight - Kafka", prefix: "kafka-", category: "analytics-iot", length: "3-59", namespace: "Microsoft.HDInsight/clusters", description: "Managed Kafka cluster for streaming data." },
  { id: "hdinsight-spark", name: "HDInsight - Spark", prefix: "spark-", category: "analytics-iot", length: "3-59", namespace: "Microsoft.HDInsight/clusters", description: "Managed Spark cluster for big data analytics." },
  { id: "hdinsight-storm", name: "HDInsight - Storm", prefix: "storm-", category: "analytics-iot", length: "3-59", namespace: "Microsoft.HDInsight/clusters", description: "Managed Storm cluster for real-time processing." },
  { id: "hdinsight-ml", name: "HDInsight - ML Services", prefix: "mls-", category: "analytics-iot", length: "3-59", namespace: "Microsoft.HDInsight/clusters", description: "Managed ML Services cluster." },
  { id: "event-hub-namespace", name: "Event Hub Namespace", prefix: "evhns-", category: "analytics-iot", length: "6-50", namespace: "Microsoft.EventHub/namespaces", description: "Container for Event Hubs." },
  { id: "event-hub", name: "Event Hub", prefix: "evh-", category: "analytics-iot", length: "1-256", namespace: "Microsoft.EventHub/namespaces/eventhubs", description: "Big data streaming platform and event ingestion service." },
  { id: "iot-hub", name: "IoT Hub", prefix: "iot-", category: "analytics-iot", length: "3-50", namespace: "Microsoft.Devices/IotHubs", description: "Managed service for bidirectional IoT device communication." },
  { id: "databricks-workspace", name: "Databricks Workspace", prefix: "dbw-", category: "analytics-iot", length: "3-64", namespace: "Microsoft.Databricks/workspaces", description: "Apache Spark-based analytics platform." },
  { id: "data-factory", name: "Data Factory", prefix: "adf-", category: "analytics-iot", length: "3-63", namespace: "Microsoft.DataFactory/factories", description: "Cloud-based data integration service." },
  { id: "time-series-insights", name: "Time Series Insights", prefix: "tsi-", category: "analytics-iot", length: "1-90", namespace: "Microsoft.TimeSeriesInsights/environments", description: "Analytics platform for IoT time series data." },
  { id: "purview", name: "Purview", prefix: "pview-", category: "analytics-iot", length: "3-63", namespace: "Microsoft.Purview/accounts", description: "Unified data governance service." },

  // VIRTUAL DESKTOP
  { id: "virtual-desktop-host-pool", name: "Virtual Desktop Host Pool", prefix: "vdpool-", category: "virtual-desktop", length: "3-64", namespace: "Microsoft.DesktopVirtualization/hostPools", description: "Collection of Azure VMs as session hosts." },
  { id: "virtual-desktop-app-group", name: "Virtual Desktop App Group", prefix: "vdag-", category: "virtual-desktop", length: "3-64", namespace: "Microsoft.DesktopVirtualization/applicationGroups", description: "Logical grouping of applications for AVD." },
  { id: "virtual-desktop-workspace", name: "Virtual Desktop Workspace", prefix: "vdws-", category: "virtual-desktop", length: "3-64", namespace: "Microsoft.DesktopVirtualization/workspaces", description: "Logical grouping of application groups." },

  // DEV TOOLS
  { id: "app-insights", name: "Application Insights", prefix: "appi-", category: "dev-tools", length: "1-260", namespace: "Microsoft.Insights/components", description: "Application performance management service." },
  { id: "power-bi-embedded", name: "Power BI Embedded", prefix: "pbi-", category: "dev-tools", length: "3-63", namespace: "Microsoft.PowerBIDedicated/capacities", description: "Embed Power BI analytics in applications." },
  { id: "power-bi-workspace", name: "Power BI Workspace", prefix: "pbiw-", category: "dev-tools", length: "3-59", namespace: "Microsoft.PowerBI/workspaces", description: "Collaborative workspace for Power BI content." },
  { id: "app-configuration", name: "App Configuration", prefix: "appcs-", category: "dev-tools", length: "5-50", namespace: "Microsoft.AppConfiguration/configurationStores", description: "Centralized management of application settings." },
  { id: "signalr", name: "SignalR Service", prefix: "sigr-", category: "dev-tools", length: "3-63", namespace: "Microsoft.SignalRService/SignalR", description: "Real-time messaging service." },
  { id: "digital-twins", name: "Digital Twins", prefix: "dt-", category: "dev-tools", length: "3-63", namespace: "Microsoft.DigitalTwins/digitalTwinsInstances", description: "Create digital representations of real-world things." },
  { id: "load-testing", name: "Load Testing", prefix: "lt-", category: "dev-tools", length: "1-64", namespace: "Microsoft.LoadTestService/loadTests", description: "Cloud-based load testing service." },
  { id: "devtest-labs", name: "DevTest Labs", prefix: "lab-", category: "dev-tools", length: "1-50", namespace: "Microsoft.DevTestLab/labs", description: "Quickly create environments for development and testing." },

  // INTEGRATION
  { id: "notification-hubs", name: "Notification Hubs", prefix: "nft-", category: "integration", length: "1-260", namespace: "Microsoft.NotificationHubs/namespaces", description: "Push notification engine for any platform." },
  { id: "notification-hubs-namespace", name: "Notification Hubs Namespace", prefix: "nftns-", category: "integration", length: "6-50", namespace: "Microsoft.NotificationHubs/namespaces", description: "Container for Notification Hubs." },
  { id: "logic-apps", name: "Logic Apps", prefix: "logic-", category: "integration", length: "1-43", namespace: "Microsoft.Logic/workflows", description: "Automate workflows and integrate apps and data." },
  { id: "service-bus-namespace", name: "Service Bus Namespace", prefix: "sbns-", category: "integration", length: "6-50", namespace: "Microsoft.ServiceBus/namespaces", description: "Cloud messaging as a service." },
  { id: "service-bus-queue", name: "Service Bus Queue", prefix: "sbq-", category: "integration", length: "1-260", namespace: "Microsoft.ServiceBus/namespaces/queues", description: "FIFO message delivery to consumers." },
  { id: "service-bus-topic", name: "Service Bus Topic", prefix: "sbt-", category: "integration", length: "1-260", namespace: "Microsoft.ServiceBus/namespaces/topics", description: "Publish-subscribe messaging pattern." },
  { id: "integration-account", name: "Integration Account", prefix: "ia-", category: "integration", length: "1-80", namespace: "Microsoft.Logic/integrationAccounts", description: "Store artifacts for B2B scenarios." },

  // MIGRATION
  { id: "database-migration", name: "Database Migration Service", prefix: "dms-", category: "migration", length: "2-62", namespace: "Microsoft.DataMigration/services", description: "Migrate databases to Azure with minimal downtime." },
  { id: "migration-project", name: "Migration Project", prefix: "migr-", category: "migration", length: "2-57", namespace: "Microsoft.Migrate/migrateProjects", description: "Track and manage migration to Azure." },
  { id: "recovery-services-vault", name: "Recovery Services Vault", prefix: "rsv-", category: "migration", length: "2-50", namespace: "Microsoft.RecoveryServices/vaults", description: "Storage entity for backup data and site recovery." },

  // MANAGEMENT
  { id: "api-management", name: "API Management", prefix: "apim-", category: "management", length: "1-50", namespace: "Microsoft.ApiManagement/service", description: "Hybrid, multi-cloud management platform for APIs." },
  { id: "automation-account", name: "Automation Account", prefix: "aa-", category: "management", length: "6-50", namespace: "Microsoft.Automation/automationAccounts", description: "Cloud-based automation and configuration service." },
  { id: "provisioning-services", name: "Device Provisioning Service", prefix: "provs-", category: "management", length: "3-64", namespace: "Microsoft.Devices/provisioningServices", description: "Zero-touch IoT device provisioning." },
  { id: "provisioning-certificate", name: "Provisioning Certificate", prefix: "pcert-", category: "management", length: "1-64", namespace: "Microsoft.Devices/provisioningServices/certificates", description: "Certificate for device provisioning." },
  { id: "action-group", name: "Action Group", prefix: "ag-", category: "management", length: "1-260", namespace: "Microsoft.Insights/actionGroups", description: "Collection of notification preferences." },
  { id: "blueprint", name: "Blueprint", prefix: "bp-", category: "management", length: "1-90", namespace: "Microsoft.Blueprint/blueprints", description: "Declarative way to orchestrate deployment of resources." },
  { id: "blueprint-assignment", name: "Blueprint Assignment", prefix: "bpa-", category: "management", length: "1-90", namespace: "Microsoft.Blueprint/blueprintAssignments", description: "Assignment of a blueprint to a scope." },
  { id: "key-vault", name: "Key Vault", prefix: "kv-", category: "management", length: "3-24", namespace: "Microsoft.KeyVault/vaults", description: "Safeguard cryptographic keys and secrets." },
  { id: "log-analytics", name: "Log Analytics Workspace", prefix: "log-", category: "management", length: "4-63", namespace: "Microsoft.OperationalInsights/workspaces", description: "Centralized logging and analytics." },
  { id: "batch-account", name: "Batch Account", prefix: "ba-", category: "management", length: "3-24", namespace: "Microsoft.Batch/batchAccounts", description: "Cloud-scale job scheduling and compute management." },
  { id: "disk-encryption-set", name: "Disk Encryption Set", prefix: "des-", category: "management", length: "1-80", namespace: "Microsoft.Compute/diskEncryptionSets", description: "Manage customer-managed keys for disk encryption." },
  { id: "maps-account", name: "Azure Maps Account", prefix: "map-", category: "management", length: "1-98", namespace: "Microsoft.Maps/accounts", description: "Geospatial APIs for adding maps and location intelligence." },
  { id: "synapse-workspace", name: "Synapse Workspace", prefix: "synw-", category: "management", length: "1-50", namespace: "Microsoft.Synapse/workspaces", description: "Limitless analytics service for data integration." },
  { id: "synapse-dedicated-pool", name: "Synapse Dedicated SQL Pool", prefix: "syndp", category: "management", length: "1-60", namespace: "Microsoft.Synapse/workspaces/sqlPools", description: "Dedicated SQL pool in Synapse Analytics." },
  { id: "synapse-spark-pool", name: "Synapse Spark Pool", prefix: "synsp", category: "management", length: "1-15", namespace: "Microsoft.Synapse/workspaces/bigDataPools", description: "Apache Spark pool in Synapse Analytics." },
  { id: "microsoft-fabric", name: "Microsoft Fabric", prefix: "fab-", category: "management", length: "3-63", namespace: "Microsoft.Fabric/capacities", description: "Unified analytics platform for data movement to insights." },
];

// Generate full resource objects
const fullResources = resources.map(r => ({
  id: r.id,
  name: r.name,
  prefix: r.prefix,
  category: r.category,
  icon: `/icons/${r.id}.svg`,
  description: r.description,
  namespace: r.namespace,
  naming: {
    convention: r.prefix,
    length: r.length,
    validCharacters: "Alphanumerics, hyphens, underscores.",
    scope: r.category === "general" ? "tenant" : "resource group"
  },
  references: {
    microsoftLearn: `https://learn.microsoft.com/en-us/azure/`,
    pricing: "https://azure.microsoft.com/en-us/pricing/"
  },
  code: {
    terraform: `resource "azurerm_${r.id.replace(/-/g, '_')}" "main" {\n  name = "${r.prefix}\${local.naming_suffix}"\n}`,
    bicep: `resource ${r.id.replace(/-/g, '')} '${r.namespace}@2023-01-01' = {\n  name: '${r.prefix}\${namingSuffix}'\n}`,
    arm: `{\n  "type": "${r.namespace}",\n  "name": "[concat('${r.prefix}', parameters('namingSuffix'))]"\n}`
  },
  suggestedQuestions: defaultQuestions
}));

// Write to file
const outputPath = path.join(__dirname, '..', 'data', 'resources.json');
fs.writeFileSync(outputPath, JSON.stringify(fullResources, null, 2));
console.log(`Generated ${fullResources.length} resources`);
