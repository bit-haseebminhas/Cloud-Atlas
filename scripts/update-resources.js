const fs = require('fs');

// Read the resources file
const resources = JSON.parse(fs.readFileSync('data/resources.json', 'utf8'));

// Private endpoints data mapping based on Azure service types
const privateEndpointsMap = {
  'storage-account': {
    commercial: {
      subResourceNames: ['blob', 'blob_secondary', 'table', 'queue', 'file', 'web', 'dfs'],
      privateDnsZoneNames: ['privatelink.blob.core.windows.net', 'privatelink.table.core.windows.net', 'privatelink.queue.core.windows.net', 'privatelink.file.core.windows.net'],
      publicDnsZoneForwarders: ['blob.core.windows.net', 'table.core.windows.net', 'queue.core.windows.net', 'file.core.windows.net']
    }
  },
  'sql-database': {
    commercial: {
      subResourceNames: ['sqlServer'],
      privateDnsZoneNames: ['privatelink.database.windows.net'],
      publicDnsZoneForwarders: ['database.windows.net']
    },
    government: {
      subResourceNames: ['sqlServer'],
      privateDnsZoneNames: ['privatelink.database.usgovcloudapi.net'],
      publicDnsZoneForwarders: ['database.usgovcloudapi.net']
    },
    china: {
      subResourceNames: ['sqlServer'],
      privateDnsZoneNames: ['privatelink.database.chinacloudapi.cn'],
      publicDnsZoneForwarders: ['database.chinacloudapi.cn']
    }
  },
  'key-vault': {
    commercial: {
      subResourceNames: ['vault'],
      privateDnsZoneNames: ['privatelink.vaultcore.azure.net'],
      publicDnsZoneForwarders: ['vault.azure.net']
    },
    government: {
      subResourceNames: ['vault'],
      privateDnsZoneNames: ['privatelink.vaultcore.usgovcloudapi.net'],
      publicDnsZoneForwarders: ['vault.usgovcloudapi.net']
    }
  },
  'cosmosdb': {
    commercial: {
      subResourceNames: ['Sql', 'MongoDB', 'Cassandra', 'Gremlin', 'Table'],
      privateDnsZoneNames: ['privatelink.documents.azure.com', 'privatelink.mongo.cosmos.azure.com'],
      publicDnsZoneForwarders: ['documents.azure.com']
    }
  },
  'container-registry': {
    commercial: {
      subResourceNames: ['registry'],
      privateDnsZoneNames: ['privatelink.azurecr.io'],
      publicDnsZoneForwarders: ['azurecr.io']
    }
  },
  'aks-cluster': {
    commercial: {
      subResourceNames: ['management'],
      privateDnsZoneNames: ['privatelink.{region}.azmk8s.io'],
      publicDnsZoneForwarders: ['{region}.azmk8s.io']
    }
  },
  'event-hub-namespace': {
    commercial: {
      subResourceNames: ['namespace'],
      privateDnsZoneNames: ['privatelink.servicebus.windows.net'],
      publicDnsZoneForwarders: ['servicebus.windows.net']
    }
  },
  'event-hub': {
    commercial: {
      subResourceNames: ['namespace'],
      privateDnsZoneNames: ['privatelink.servicebus.windows.net'],
      publicDnsZoneForwarders: ['servicebus.windows.net']
    }
  },
  'service-bus-namespace': {
    commercial: {
      subResourceNames: ['namespace'],
      privateDnsZoneNames: ['privatelink.servicebus.windows.net'],
      publicDnsZoneForwarders: ['servicebus.windows.net']
    }
  },
  'app-service': {
    commercial: {
      subResourceNames: ['sites'],
      privateDnsZoneNames: ['privatelink.azurewebsites.net'],
      publicDnsZoneForwarders: ['azurewebsites.net']
    }
  },
  'function-app': {
    commercial: {
      subResourceNames: ['sites'],
      privateDnsZoneNames: ['privatelink.azurewebsites.net'],
      publicDnsZoneForwarders: ['azurewebsites.net']
    }
  },
  'redis-cache': {
    commercial: {
      subResourceNames: ['redisCache'],
      privateDnsZoneNames: ['privatelink.redis.cache.windows.net'],
      publicDnsZoneForwarders: ['redis.cache.windows.net']
    }
  },
  'cognitive-search': {
    commercial: {
      subResourceNames: ['searchService'],
      privateDnsZoneNames: ['privatelink.search.windows.net'],
      publicDnsZoneForwarders: ['search.windows.net']
    }
  },
  'openai-service': {
    commercial: {
      subResourceNames: ['account'],
      privateDnsZoneNames: ['privatelink.openai.azure.com'],
      publicDnsZoneForwarders: ['openai.azure.com']
    }
  },
  'iot-hub': {
    commercial: {
      subResourceNames: ['iotHub'],
      privateDnsZoneNames: ['privatelink.azure-devices.net'],
      publicDnsZoneForwarders: ['azure-devices.net']
    }
  },
  'signalr': {
    commercial: {
      subResourceNames: ['signalr'],
      privateDnsZoneNames: ['privatelink.service.signalr.net'],
      publicDnsZoneForwarders: ['service.signalr.net']
    }
  },
  'data-factory': {
    commercial: {
      subResourceNames: ['dataFactory', 'portal'],
      privateDnsZoneNames: ['privatelink.datafactory.azure.net'],
      publicDnsZoneForwarders: ['datafactory.azure.net']
    }
  },
  'synapse-workspace': {
    commercial: {
      subResourceNames: ['Sql', 'SqlOnDemand', 'Dev'],
      privateDnsZoneNames: ['privatelink.sql.azuresynapse.net', 'privatelink.dev.azuresynapse.net'],
      publicDnsZoneForwarders: ['sql.azuresynapse.net']
    }
  },
  'postgresql-database': {
    commercial: {
      subResourceNames: ['postgresqlServer'],
      privateDnsZoneNames: ['privatelink.postgres.database.azure.com'],
      publicDnsZoneForwarders: ['postgres.database.azure.com']
    }
  },
  'mysql-database': {
    commercial: {
      subResourceNames: ['mysqlServer'],
      privateDnsZoneNames: ['privatelink.mysql.database.azure.com'],
      publicDnsZoneForwarders: ['mysql.database.azure.com']
    }
  },
  'mariadb': {
    commercial: {
      subResourceNames: ['mariadbServer'],
      privateDnsZoneNames: ['privatelink.mariadb.database.azure.com'],
      publicDnsZoneForwarders: ['mariadb.database.azure.com']
    }
  },
  'machine-learning': {
    commercial: {
      subResourceNames: ['amlworkspace'],
      privateDnsZoneNames: ['privatelink.api.azureml.ms', 'privatelink.notebooks.azure.net'],
      publicDnsZoneForwarders: ['api.azureml.ms']
    }
  },
  'api-management': {
    commercial: {
      subResourceNames: ['Gateway', 'Portal', 'Management'],
      privateDnsZoneNames: ['privatelink.azure-api.net'],
      publicDnsZoneForwarders: ['azure-api.net']
    }
  },
  'purview': {
    commercial: {
      subResourceNames: ['account', 'portal'],
      privateDnsZoneNames: ['privatelink.purview.azure.com'],
      publicDnsZoneForwarders: ['purview.azure.com']
    }
  },
  'recovery-services-vault': {
    commercial: {
      subResourceNames: ['AzureBackup', 'AzureSiteRecovery'],
      privateDnsZoneNames: ['privatelink.{region}.backup.windowsazure.com'],
      publicDnsZoneForwarders: ['{region}.backup.windowsazure.com']
    }
  },
  'event-grid-topic': {
    commercial: {
      subResourceNames: ['topic'],
      privateDnsZoneNames: ['privatelink.eventgrid.azure.net'],
      publicDnsZoneForwarders: ['eventgrid.azure.net']
    }
  },
  'event-grid-domain': {
    commercial: {
      subResourceNames: ['domain'],
      privateDnsZoneNames: ['privatelink.eventgrid.azure.net'],
      publicDnsZoneForwarders: ['eventgrid.azure.net']
    }
  },
  'app-configuration': {
    commercial: {
      subResourceNames: ['configurationStores'],
      privateDnsZoneNames: ['privatelink.azconfig.io'],
      publicDnsZoneForwarders: ['azconfig.io']
    }
  },
  'automation-account': {
    commercial: {
      subResourceNames: ['Webhook', 'DSCAndHybridWorker'],
      privateDnsZoneNames: ['privatelink.azure-automation.net'],
      publicDnsZoneForwarders: ['azure-automation.net']
    }
  }
};

// Terraform docs mapping
const terraformDocsMap = {
  'Microsoft.Storage/storageAccounts': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/storage_account',
  'Microsoft.Sql/servers': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/mssql_server',
  'Microsoft.Sql/servers/databases': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/mssql_database',
  'Microsoft.KeyVault/vaults': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/key_vault',
  'Microsoft.DocumentDB/databaseAccounts': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/cosmosdb_account',
  'Microsoft.ContainerRegistry/registries': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/container_registry',
  'Microsoft.ContainerService/managedClusters': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/kubernetes_cluster',
  'Microsoft.Web/sites': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/linux_web_app',
  'Microsoft.Web/serverfarms': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/service_plan',
  'Microsoft.Network/virtualNetworks': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/virtual_network',
  'Microsoft.Network/networkSecurityGroups': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/network_security_group',
  'Microsoft.Network/loadBalancers': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/lb',
  'Microsoft.Network/applicationGateways': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/application_gateway',
  'Microsoft.Network/publicIPAddresses': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/public_ip',
  'Microsoft.Compute/virtualMachines': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/linux_virtual_machine',
  'Microsoft.Compute/virtualMachineScaleSets': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/linux_virtual_machine_scale_set',
  'Microsoft.EventHub/namespaces': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/eventhub_namespace',
  'Microsoft.ServiceBus/namespaces': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/servicebus_namespace',
  'Microsoft.Cache/Redis': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/redis_cache',
  'Microsoft.CognitiveServices/accounts': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/cognitive_account',
  'Microsoft.Search/searchServices': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/search_service',
  'Microsoft.Devices/IotHubs': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/iothub',
  'Microsoft.SignalRService/SignalR': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/signalr_service',
  'Microsoft.DataFactory/factories': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/data_factory',
  'Microsoft.Synapse/workspaces': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/synapse_workspace',
  'Microsoft.DBforPostgreSQL/servers': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/postgresql_server',
  'Microsoft.DBforPostgreSQL/flexibleServers': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/postgresql_flexible_server',
  'Microsoft.DBforMySQL/servers': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/mysql_server',
  'Microsoft.DBforMySQL/flexibleServers': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/mysql_flexible_server',
  'Microsoft.DBforMariaDB/servers': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/mariadb_server',
  'Microsoft.Batch/batchAccounts': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/batch_account',
  'Microsoft.MachineLearningServices/workspaces': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/machine_learning_workspace',
  'Microsoft.ApiManagement/service': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/api_management',
  'Microsoft.Purview/accounts': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/purview_account',
  'Microsoft.RecoveryServices/vaults': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/recovery_services_vault',
  'Microsoft.EventGrid/topics': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/eventgrid_topic',
  'Microsoft.EventGrid/domains': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/eventgrid_domain',
  'Microsoft.Logic/workflows': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/logic_app_workflow',
  'Microsoft.Automation/automationAccounts': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/automation_account',
  'Microsoft.Insights/components': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/application_insights',
  'Microsoft.OperationalInsights/workspaces': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/log_analytics_workspace',
  'Microsoft.Resources/resourceGroups': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/resource_group',
  'Microsoft.Network/privateDnsZones': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/private_dns_zone',
  'Microsoft.Network/privateEndpoints': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/private_endpoint',
  'Microsoft.Network/networkInterfaces': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/network_interface',
  'Microsoft.Network/routeTables': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/route_table',
  'Microsoft.Network/natGateways': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/nat_gateway',
  'Microsoft.Network/bastionHosts': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/bastion_host',
  'Microsoft.Network/azureFirewalls': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/firewall',
  'Microsoft.Network/virtualNetworkGateways': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/virtual_network_gateway',
  'Microsoft.Network/expressRouteCircuits': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/express_route_circuit',
  'Microsoft.Network/dnszones': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/dns_zone',
  'Microsoft.Network/trafficManagerProfiles': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/traffic_manager_profile',
  'Microsoft.Network/frontDoors': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/frontdoor',
  'Microsoft.Cdn/profiles': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/cdn_profile',
  'Microsoft.ContainerInstance/containerGroups': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/container_group',
  'Microsoft.App/containerApps': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/container_app',
  'Microsoft.App/managedEnvironments': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/container_app_environment',
  'Microsoft.AppConfiguration/configurationStores': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/app_configuration',
  'Microsoft.DesktopVirtualization/hostPools': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/virtual_desktop_host_pool',
  'Microsoft.DesktopVirtualization/applicationGroups': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/virtual_desktop_application_group',
  'Microsoft.DesktopVirtualization/workspaces': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/virtual_desktop_workspace',
  'Microsoft.Kusto/Clusters': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/kusto_cluster',
  'Microsoft.StreamAnalytics/streamingjobs': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/stream_analytics_job',
  'Microsoft.TimeSeriesInsights/environments': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/iot_time_series_insights_gen2_environment',
  'Microsoft.DigitalTwins/digitalTwinsInstances': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/digital_twins_instance',
  'Microsoft.Maps/accounts': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/maps_account',
  'Microsoft.NotificationHubs/namespaces': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/notification_hub_namespace',
  'Microsoft.DevTestLab/labs': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/dev_test_lab',
  'Microsoft.Databricks/workspaces': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/databricks_workspace',
  'Microsoft.DataLakeStore/accounts': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/data_lake_store',
  'Microsoft.DataLakeAnalytics/accounts': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/data_lake_analytics_account',
  'Microsoft.HDInsight/clusters': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/hdinsight_hadoop_cluster',
  'Microsoft.AnalysisServices/servers': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/analysis_services_server',
  'Microsoft.PowerBIDedicated/capacities': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/powerbi_embedded',
  'Microsoft.BotService/botServices': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/bot_channels_registration',
  'Microsoft.Migrate/assessmentProjects': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/resource_group',
  'Microsoft.LoadTestService/loadTests': 'https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/load_test'
};

// Update each resource
resources.forEach(resource => {
  // Skip if already has full data (like sql-server which we already updated)
  if (resource.id === 'sql-server') return;

  // Add utilities - generate portal URL from namespace
  const encodedNamespace = encodeURIComponent(resource.namespace);
  resource.utilities = {
    portalUrl: `https://portal.azure.com/#browse/${encodedNamespace}`
  };

  // Add terraform docs if available
  if (terraformDocsMap[resource.namespace] && !resource.references.terraformDocs) {
    resource.references.terraformDocs = terraformDocsMap[resource.namespace];
  }

  // Add bicep/arm docs based on namespace
  if (resource.namespace && !resource.references.bicepDocs) {
    const parts = resource.namespace.split('/');
    if (parts.length >= 2) {
      const provider = parts[0].toLowerCase();
      const resourceType = parts.slice(1).join('/').toLowerCase();
      resource.references.bicepDocs = `https://learn.microsoft.com/en-us/azure/templates/${provider}/${resourceType}`;
      resource.references.armDocs = resource.references.bicepDocs;
    }
  }

  // Add private endpoints if available for this resource
  if (privateEndpointsMap[resource.id]) {
    resource.privateEndpoints = privateEndpointsMap[resource.id];
  }
});

// Write the updated resources file
fs.writeFileSync('data/resources.json', JSON.stringify(resources, null, 2));
console.log('Updated', resources.length, 'resources');
