const fs = require('fs');

// Read the resources file
const resources = JSON.parse(fs.readFileSync('data/resources.json', 'utf8'));

// Comprehensive code templates for each resource type
const codeTemplates = {
  'management-group': {
    terraform: `resource "azurerm_management_group" "main" {
  display_name               = "mg-\${var.environment}"
  parent_management_group_id = data.azurerm_management_group.parent.id

  subscription_ids = var.subscription_ids
}`,
    bicep: `targetScope = 'tenant'

resource managementGroup 'Microsoft.Management/managementGroups@2021-04-01' = {
  name: 'mg-\${environment}'
  properties: {
    displayName: 'mg-\${environment}'
    details: {
      parent: {
        id: parentManagementGroupId
      }
    }
  }
}`,
    arm: `{
  "$schema": "https://schema.management.azure.com/schemas/2019-08-01/tenantDeploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "parameters": {
    "managementGroupName": { "type": "string" },
    "parentId": { "type": "string" }
  },
  "resources": [{
    "type": "Microsoft.Management/managementGroups",
    "apiVersion": "2021-04-01",
    "name": "[parameters('managementGroupName')]",
    "properties": {
      "displayName": "[parameters('managementGroupName')]",
      "details": {
        "parent": { "id": "[parameters('parentId')]" }
      }
    }
  }]
}`
  },
  'subscriptions': {
    terraform: `data "azurerm_subscription" "current" {}

output "subscription_id" {
  value = data.azurerm_subscription.current.subscription_id
}

output "display_name" {
  value = data.azurerm_subscription.current.display_name
}`,
    bicep: `targetScope = 'subscription'

output subscriptionId string = subscription().subscriptionId
output displayName string = subscription().displayName
output tenantId string = subscription().tenantId`,
    arm: `{
  "$schema": "https://schema.management.azure.com/schemas/2018-05-01/subscriptionDeploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "outputs": {
    "subscriptionId": {
      "type": "string",
      "value": "[subscription().subscriptionId]"
    }
  }
}`
  },
  'resource-group': {
    terraform: `resource "azurerm_resource_group" "main" {
  name     = "rg-\${var.project}-\${var.environment}-\${var.location_short}"
  location = var.location

  tags = {
    Environment = var.environment
    Project     = var.project
    ManagedBy   = "Terraform"
  }
}`,
    bicep: `targetScope = 'subscription'

param location string = 'eastus'
param environment string = 'dev'
param project string = 'myapp'

resource resourceGroup 'Microsoft.Resources/resourceGroups@2021-04-01' = {
  name: 'rg-\${project}-\${environment}-\${location}'
  location: location
  tags: {
    Environment: environment
    Project: project
    ManagedBy: 'Bicep'
  }
}`,
    arm: `{
  "$schema": "https://schema.management.azure.com/schemas/2018-05-01/subscriptionDeploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "parameters": {
    "rgName": { "type": "string" },
    "location": { "type": "string", "defaultValue": "eastus" }
  },
  "resources": [{
    "type": "Microsoft.Resources/resourceGroups",
    "apiVersion": "2021-04-01",
    "name": "[parameters('rgName')]",
    "location": "[parameters('location')]",
    "tags": {
      "Environment": "Production",
      "ManagedBy": "ARM"
    }
  }]
}`
  },
  'virtual-network': {
    terraform: `resource "azurerm_virtual_network" "main" {
  name                = "vnet-\${var.project}-\${var.environment}-\${var.location_short}"
  location            = azurerm_resource_group.main.location
  resource_group_name = azurerm_resource_group.main.name
  address_space       = ["10.0.0.0/16"]

  dns_servers = var.dns_servers

  tags = var.tags
}

resource "azurerm_subnet" "default" {
  name                 = "snet-default"
  resource_group_name  = azurerm_resource_group.main.name
  virtual_network_name = azurerm_virtual_network.main.name
  address_prefixes     = ["10.0.1.0/24"]
}`,
    bicep: `param location string = resourceGroup().location
param vnetName string = 'vnet-\${uniqueString(resourceGroup().id)}'
param addressPrefix string = '10.0.0.0/16'

resource virtualNetwork 'Microsoft.Network/virtualNetworks@2023-05-01' = {
  name: vnetName
  location: location
  properties: {
    addressSpace: {
      addressPrefixes: [addressPrefix]
    }
    subnets: [
      {
        name: 'default'
        properties: {
          addressPrefix: '10.0.1.0/24'
        }
      }
    ]
  }
}

output vnetId string = virtualNetwork.id`,
    arm: `{
  "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "parameters": {
    "vnetName": { "type": "string" },
    "location": { "type": "string", "defaultValue": "[resourceGroup().location]" }
  },
  "resources": [{
    "type": "Microsoft.Network/virtualNetworks",
    "apiVersion": "2023-05-01",
    "name": "[parameters('vnetName')]",
    "location": "[parameters('location')]",
    "properties": {
      "addressSpace": { "addressPrefixes": ["10.0.0.0/16"] },
      "subnets": [{
        "name": "default",
        "properties": { "addressPrefix": "10.0.1.0/24" }
      }]
    }
  }]
}`
  },
  'subnet': {
    terraform: `resource "azurerm_subnet" "main" {
  name                 = "snet-\${var.workload}-\${var.environment}"
  resource_group_name  = azurerm_resource_group.main.name
  virtual_network_name = azurerm_virtual_network.main.name
  address_prefixes     = ["10.0.2.0/24"]

  service_endpoints = [
    "Microsoft.Storage",
    "Microsoft.Sql",
    "Microsoft.KeyVault"
  ]

  delegation {
    name = "delegation"
    service_delegation {
      name = "Microsoft.Web/serverFarms"
      actions = ["Microsoft.Network/virtualNetworks/subnets/action"]
    }
  }
}`,
    bicep: `param vnetName string
param subnetName string = 'snet-workload'
param addressPrefix string = '10.0.2.0/24'

resource vnet 'Microsoft.Network/virtualNetworks@2023-05-01' existing = {
  name: vnetName
}

resource subnet 'Microsoft.Network/virtualNetworks/subnets@2023-05-01' = {
  parent: vnet
  name: subnetName
  properties: {
    addressPrefix: addressPrefix
    serviceEndpoints: [
      { service: 'Microsoft.Storage' }
      { service: 'Microsoft.Sql' }
    ]
  }
}`,
    arm: `{
  "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "parameters": {
    "vnetName": { "type": "string" },
    "subnetName": { "type": "string" },
    "addressPrefix": { "type": "string", "defaultValue": "10.0.2.0/24" }
  },
  "resources": [{
    "type": "Microsoft.Network/virtualNetworks/subnets",
    "apiVersion": "2023-05-01",
    "name": "[concat(parameters('vnetName'), '/', parameters('subnetName'))]",
    "properties": {
      "addressPrefix": "[parameters('addressPrefix')]"
    }
  }]
}`
  },
  'network-security-group': {
    terraform: `resource "azurerm_network_security_group" "main" {
  name                = "nsg-\${var.workload}-\${var.environment}"
  location            = azurerm_resource_group.main.location
  resource_group_name = azurerm_resource_group.main.name

  security_rule {
    name                       = "AllowHTTPS"
    priority                   = 100
    direction                  = "Inbound"
    access                     = "Allow"
    protocol                   = "Tcp"
    source_port_range          = "*"
    destination_port_range     = "443"
    source_address_prefix      = "*"
    destination_address_prefix = "*"
  }

  security_rule {
    name                       = "DenyAllInbound"
    priority                   = 4096
    direction                  = "Inbound"
    access                     = "Deny"
    protocol                   = "*"
    source_port_range          = "*"
    destination_port_range     = "*"
    source_address_prefix      = "*"
    destination_address_prefix = "*"
  }

  tags = var.tags
}`,
    bicep: `param location string = resourceGroup().location
param nsgName string

resource nsg 'Microsoft.Network/networkSecurityGroups@2023-05-01' = {
  name: nsgName
  location: location
  properties: {
    securityRules: [
      {
        name: 'AllowHTTPS'
        properties: {
          priority: 100
          direction: 'Inbound'
          access: 'Allow'
          protocol: 'Tcp'
          sourcePortRange: '*'
          destinationPortRange: '443'
          sourceAddressPrefix: '*'
          destinationAddressPrefix: '*'
        }
      }
    ]
  }
}`,
    arm: `{
  "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "parameters": {
    "nsgName": { "type": "string" },
    "location": { "type": "string", "defaultValue": "[resourceGroup().location]" }
  },
  "resources": [{
    "type": "Microsoft.Network/networkSecurityGroups",
    "apiVersion": "2023-05-01",
    "name": "[parameters('nsgName')]",
    "location": "[parameters('location')]",
    "properties": {
      "securityRules": [{
        "name": "AllowHTTPS",
        "properties": {
          "priority": 100,
          "direction": "Inbound",
          "access": "Allow",
          "protocol": "Tcp",
          "sourcePortRange": "*",
          "destinationPortRange": "443",
          "sourceAddressPrefix": "*",
          "destinationAddressPrefix": "*"
        }
      }]
    }
  }]
}`
  },
  'storage-account': {
    terraform: `resource "azurerm_storage_account" "main" {
  name                     = "st\${var.project}\${var.environment}"
  resource_group_name      = azurerm_resource_group.main.name
  location                 = azurerm_resource_group.main.location
  account_tier             = "Standard"
  account_replication_type = "GRS"
  account_kind             = "StorageV2"
  min_tls_version          = "TLS1_2"

  blob_properties {
    versioning_enabled = true
    delete_retention_policy {
      days = 7
    }
    container_delete_retention_policy {
      days = 7
    }
  }

  network_rules {
    default_action = "Deny"
    bypass         = ["AzureServices"]
    ip_rules       = var.allowed_ips
  }

  tags = var.tags
}`,
    bicep: `param location string = resourceGroup().location
param storageAccountName string = 'st\${uniqueString(resourceGroup().id)}'

resource storageAccount 'Microsoft.Storage/storageAccounts@2023-01-01' = {
  name: storageAccountName
  location: location
  sku: {
    name: 'Standard_GRS'
  }
  kind: 'StorageV2'
  properties: {
    minimumTlsVersion: 'TLS1_2'
    supportsHttpsTrafficOnly: true
    allowBlobPublicAccess: false
    networkAcls: {
      defaultAction: 'Deny'
      bypass: 'AzureServices'
    }
  }
}

output storageAccountId string = storageAccount.id
output primaryBlobEndpoint string = storageAccount.properties.primaryEndpoints.blob`,
    arm: `{
  "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "parameters": {
    "storageAccountName": { "type": "string" },
    "location": { "type": "string", "defaultValue": "[resourceGroup().location]" }
  },
  "resources": [{
    "type": "Microsoft.Storage/storageAccounts",
    "apiVersion": "2023-01-01",
    "name": "[parameters('storageAccountName')]",
    "location": "[parameters('location')]",
    "sku": { "name": "Standard_GRS" },
    "kind": "StorageV2",
    "properties": {
      "minimumTlsVersion": "TLS1_2",
      "supportsHttpsTrafficOnly": true,
      "allowBlobPublicAccess": false
    }
  }]
}`
  },
  'key-vault': {
    terraform: `data "azurerm_client_config" "current" {}

resource "azurerm_key_vault" "main" {
  name                        = "kv-\${var.project}-\${var.environment}"
  location                    = azurerm_resource_group.main.location
  resource_group_name         = azurerm_resource_group.main.name
  tenant_id                   = data.azurerm_client_config.current.tenant_id
  sku_name                    = "standard"
  soft_delete_retention_days  = 90
  purge_protection_enabled    = true
  enable_rbac_authorization   = true

  network_acls {
    default_action = "Deny"
    bypass         = "AzureServices"
  }

  tags = var.tags
}`,
    bicep: `param location string = resourceGroup().location
param keyVaultName string
param tenantId string = subscription().tenantId

resource keyVault 'Microsoft.KeyVault/vaults@2023-07-01' = {
  name: keyVaultName
  location: location
  properties: {
    tenantId: tenantId
    sku: {
      family: 'A'
      name: 'standard'
    }
    enableRbacAuthorization: true
    enableSoftDelete: true
    softDeleteRetentionInDays: 90
    enablePurgeProtection: true
    networkAcls: {
      defaultAction: 'Deny'
      bypass: 'AzureServices'
    }
  }
}

output keyVaultUri string = keyVault.properties.vaultUri`,
    arm: `{
  "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "parameters": {
    "keyVaultName": { "type": "string" },
    "location": { "type": "string", "defaultValue": "[resourceGroup().location]" },
    "tenantId": { "type": "string", "defaultValue": "[subscription().tenantId]" }
  },
  "resources": [{
    "type": "Microsoft.KeyVault/vaults",
    "apiVersion": "2023-07-01",
    "name": "[parameters('keyVaultName')]",
    "location": "[parameters('location')]",
    "properties": {
      "tenantId": "[parameters('tenantId')]",
      "sku": { "family": "A", "name": "standard" },
      "enableRbacAuthorization": true,
      "enableSoftDelete": true,
      "softDeleteRetentionInDays": 90
    }
  }]
}`
  },
  'sql-database': {
    terraform: `resource "azurerm_mssql_database" "main" {
  name           = "sqldb-\${var.project}-\${var.environment}"
  server_id      = azurerm_mssql_server.main.id
  collation      = "SQL_Latin1_General_CP1_CI_AS"
  max_size_gb    = 32
  sku_name       = "GP_S_Gen5_2"
  zone_redundant = true

  short_term_retention_policy {
    retention_days = 7
  }

  long_term_retention_policy {
    weekly_retention  = "P1W"
    monthly_retention = "P1M"
    yearly_retention  = "P1Y"
    week_of_year      = 1
  }

  tags = var.tags
}`,
    bicep: `param sqlServerName string
param databaseName string = 'sqldb-\${uniqueString(resourceGroup().id)}'

resource sqlServer 'Microsoft.Sql/servers@2023-05-01-preview' existing = {
  name: sqlServerName
}

resource sqlDatabase 'Microsoft.Sql/servers/databases@2023-05-01-preview' = {
  parent: sqlServer
  name: databaseName
  location: resourceGroup().location
  sku: {
    name: 'GP_S_Gen5'
    tier: 'GeneralPurpose'
    capacity: 2
  }
  properties: {
    collation: 'SQL_Latin1_General_CP1_CI_AS'
    maxSizeBytes: 34359738368
    zoneRedundant: true
  }
}`,
    arm: `{
  "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "parameters": {
    "sqlServerName": { "type": "string" },
    "databaseName": { "type": "string" }
  },
  "resources": [{
    "type": "Microsoft.Sql/servers/databases",
    "apiVersion": "2023-05-01-preview",
    "name": "[concat(parameters('sqlServerName'), '/', parameters('databaseName'))]",
    "location": "[resourceGroup().location]",
    "sku": { "name": "GP_S_Gen5", "tier": "GeneralPurpose", "capacity": 2 },
    "properties": {
      "collation": "SQL_Latin1_General_CP1_CI_AS",
      "maxSizeBytes": 34359738368
    }
  }]
}`
  },
  'app-service': {
    terraform: `resource "azurerm_linux_web_app" "main" {
  name                = "app-\${var.project}-\${var.environment}"
  location            = azurerm_resource_group.main.location
  resource_group_name = azurerm_resource_group.main.name
  service_plan_id     = azurerm_service_plan.main.id
  https_only          = true

  site_config {
    always_on           = true
    minimum_tls_version = "1.2"
    ftps_state          = "Disabled"

    application_stack {
      node_version = "18-lts"
    }
  }

  app_settings = {
    "WEBSITE_NODE_DEFAULT_VERSION" = "~18"
    "SCM_DO_BUILD_DURING_DEPLOYMENT" = "true"
  }

  identity {
    type = "SystemAssigned"
  }

  tags = var.tags
}`,
    bicep: `param location string = resourceGroup().location
param appName string
param appServicePlanId string

resource webApp 'Microsoft.Web/sites@2023-01-01' = {
  name: appName
  location: location
  kind: 'app,linux'
  identity: {
    type: 'SystemAssigned'
  }
  properties: {
    serverFarmId: appServicePlanId
    httpsOnly: true
    siteConfig: {
      linuxFxVersion: 'NODE|18-lts'
      alwaysOn: true
      minTlsVersion: '1.2'
      ftpsState: 'Disabled'
    }
  }
}

output appUrl string = 'https://\${webApp.properties.defaultHostName}'`,
    arm: `{
  "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "parameters": {
    "appName": { "type": "string" },
    "appServicePlanId": { "type": "string" }
  },
  "resources": [{
    "type": "Microsoft.Web/sites",
    "apiVersion": "2023-01-01",
    "name": "[parameters('appName')]",
    "location": "[resourceGroup().location]",
    "kind": "app,linux",
    "identity": { "type": "SystemAssigned" },
    "properties": {
      "serverFarmId": "[parameters('appServicePlanId')]",
      "httpsOnly": true,
      "siteConfig": {
        "linuxFxVersion": "NODE|18-lts",
        "alwaysOn": true,
        "minTlsVersion": "1.2"
      }
    }
  }]
}`
  },
  'function-app': {
    terraform: `resource "azurerm_linux_function_app" "main" {
  name                       = "func-\${var.project}-\${var.environment}"
  location                   = azurerm_resource_group.main.location
  resource_group_name        = azurerm_resource_group.main.name
  service_plan_id            = azurerm_service_plan.main.id
  storage_account_name       = azurerm_storage_account.main.name
  storage_account_access_key = azurerm_storage_account.main.primary_access_key

  site_config {
    always_on = true
    application_stack {
      node_version = "18"
    }
  }

  app_settings = {
    "FUNCTIONS_WORKER_RUNTIME"    = "node"
    "WEBSITE_NODE_DEFAULT_VERSION" = "~18"
  }

  identity {
    type = "SystemAssigned"
  }

  tags = var.tags
}`,
    bicep: `param location string = resourceGroup().location
param functionAppName string
param appServicePlanId string
param storageAccountName string

resource storageAccount 'Microsoft.Storage/storageAccounts@2023-01-01' existing = {
  name: storageAccountName
}

resource functionApp 'Microsoft.Web/sites@2023-01-01' = {
  name: functionAppName
  location: location
  kind: 'functionapp,linux'
  identity: {
    type: 'SystemAssigned'
  }
  properties: {
    serverFarmId: appServicePlanId
    siteConfig: {
      linuxFxVersion: 'NODE|18'
      appSettings: [
        { name: 'FUNCTIONS_WORKER_RUNTIME', value: 'node' }
        { name: 'AzureWebJobsStorage', value: 'DefaultEndpointsProtocol=https;AccountName=\${storageAccount.name};AccountKey=\${storageAccount.listKeys().keys[0].value}' }
      ]
    }
  }
}`,
    arm: `{
  "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "parameters": {
    "functionAppName": { "type": "string" },
    "appServicePlanId": { "type": "string" },
    "storageAccountName": { "type": "string" }
  },
  "resources": [{
    "type": "Microsoft.Web/sites",
    "apiVersion": "2023-01-01",
    "name": "[parameters('functionAppName')]",
    "location": "[resourceGroup().location]",
    "kind": "functionapp,linux",
    "identity": { "type": "SystemAssigned" },
    "properties": {
      "serverFarmId": "[parameters('appServicePlanId')]",
      "siteConfig": {
        "linuxFxVersion": "NODE|18"
      }
    }
  }]
}`
  },
  'aks-cluster': {
    terraform: `resource "azurerm_kubernetes_cluster" "main" {
  name                = "aks-\${var.project}-\${var.environment}"
  location            = azurerm_resource_group.main.location
  resource_group_name = azurerm_resource_group.main.name
  dns_prefix          = "aks-\${var.project}"
  kubernetes_version  = "1.28"

  default_node_pool {
    name                = "default"
    node_count          = 3
    vm_size             = "Standard_D4s_v3"
    enable_auto_scaling = true
    min_count           = 1
    max_count           = 5
    vnet_subnet_id      = azurerm_subnet.aks.id
  }

  identity {
    type = "SystemAssigned"
  }

  network_profile {
    network_plugin    = "azure"
    load_balancer_sku = "standard"
    network_policy    = "calico"
  }

  oms_agent {
    log_analytics_workspace_id = azurerm_log_analytics_workspace.main.id
  }

  tags = var.tags
}`,
    bicep: `param location string = resourceGroup().location
param clusterName string
param nodeCount int = 3
param vmSize string = 'Standard_D4s_v3'

resource aksCluster 'Microsoft.ContainerService/managedClusters@2023-10-01' = {
  name: clusterName
  location: location
  identity: {
    type: 'SystemAssigned'
  }
  properties: {
    kubernetesVersion: '1.28'
    dnsPrefix: clusterName
    agentPoolProfiles: [
      {
        name: 'default'
        count: nodeCount
        vmSize: vmSize
        mode: 'System'
        enableAutoScaling: true
        minCount: 1
        maxCount: 5
      }
    ]
    networkProfile: {
      networkPlugin: 'azure'
      loadBalancerSku: 'standard'
    }
  }
}`,
    arm: `{
  "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "parameters": {
    "clusterName": { "type": "string" },
    "nodeCount": { "type": "int", "defaultValue": 3 }
  },
  "resources": [{
    "type": "Microsoft.ContainerService/managedClusters",
    "apiVersion": "2023-10-01",
    "name": "[parameters('clusterName')]",
    "location": "[resourceGroup().location]",
    "identity": { "type": "SystemAssigned" },
    "properties": {
      "kubernetesVersion": "1.28",
      "dnsPrefix": "[parameters('clusterName')]",
      "agentPoolProfiles": [{
        "name": "default",
        "count": "[parameters('nodeCount')]",
        "vmSize": "Standard_D4s_v3",
        "mode": "System"
      }]
    }
  }]
}`
  },
  'container-registry': {
    terraform: `resource "azurerm_container_registry" "main" {
  name                = "cr\${var.project}\${var.environment}"
  resource_group_name = azurerm_resource_group.main.name
  location            = azurerm_resource_group.main.location
  sku                 = "Premium"
  admin_enabled       = false

  georeplications {
    location                = "West Europe"
    zone_redundancy_enabled = true
  }

  network_rule_set {
    default_action = "Deny"
  }

  retention_policy {
    days    = 30
    enabled = true
  }

  tags = var.tags
}`,
    bicep: `param location string = resourceGroup().location
param acrName string

resource containerRegistry 'Microsoft.ContainerRegistry/registries@2023-07-01' = {
  name: acrName
  location: location
  sku: {
    name: 'Premium'
  }
  properties: {
    adminUserEnabled: false
    networkRuleSet: {
      defaultAction: 'Deny'
    }
    policies: {
      retentionPolicy: {
        days: 30
        status: 'enabled'
      }
    }
  }
}

output loginServer string = containerRegistry.properties.loginServer`,
    arm: `{
  "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "parameters": {
    "acrName": { "type": "string" }
  },
  "resources": [{
    "type": "Microsoft.ContainerRegistry/registries",
    "apiVersion": "2023-07-01",
    "name": "[parameters('acrName')]",
    "location": "[resourceGroup().location]",
    "sku": { "name": "Premium" },
    "properties": {
      "adminUserEnabled": false
    }
  }]
}`
  },
  'cosmosdb': {
    terraform: `resource "azurerm_cosmosdb_account" "main" {
  name                = "cosmos-\${var.project}-\${var.environment}"
  location            = azurerm_resource_group.main.location
  resource_group_name = azurerm_resource_group.main.name
  offer_type          = "Standard"
  kind                = "GlobalDocumentDB"

  enable_automatic_failover = true

  consistency_policy {
    consistency_level       = "Session"
    max_interval_in_seconds = 5
    max_staleness_prefix    = 100
  }

  geo_location {
    location          = azurerm_resource_group.main.location
    failover_priority = 0
  }

  geo_location {
    location          = "westeurope"
    failover_priority = 1
  }

  backup {
    type                = "Periodic"
    interval_in_minutes = 240
    retention_in_hours  = 8
  }

  tags = var.tags
}`,
    bicep: `param location string = resourceGroup().location
param accountName string

resource cosmosAccount 'Microsoft.DocumentDB/databaseAccounts@2023-11-15' = {
  name: accountName
  location: location
  kind: 'GlobalDocumentDB'
  properties: {
    databaseAccountOfferType: 'Standard'
    enableAutomaticFailover: true
    consistencyPolicy: {
      defaultConsistencyLevel: 'Session'
    }
    locations: [
      {
        locationName: location
        failoverPriority: 0
        isZoneRedundant: true
      }
    ]
  }
}

output documentEndpoint string = cosmosAccount.properties.documentEndpoint`,
    arm: `{
  "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "parameters": {
    "accountName": { "type": "string" }
  },
  "resources": [{
    "type": "Microsoft.DocumentDB/databaseAccounts",
    "apiVersion": "2023-11-15",
    "name": "[parameters('accountName')]",
    "location": "[resourceGroup().location]",
    "kind": "GlobalDocumentDB",
    "properties": {
      "databaseAccountOfferType": "Standard",
      "consistencyPolicy": {
        "defaultConsistencyLevel": "Session"
      },
      "locations": [{
        "locationName": "[resourceGroup().location]",
        "failoverPriority": 0
      }]
    }
  }]
}`
  },
  'virtual-machine': {
    terraform: `resource "azurerm_linux_virtual_machine" "main" {
  name                  = "vm-\${var.project}-\${var.environment}"
  location              = azurerm_resource_group.main.location
  resource_group_name   = azurerm_resource_group.main.name
  size                  = "Standard_D4s_v3"
  admin_username        = var.admin_username
  network_interface_ids = [azurerm_network_interface.main.id]

  admin_ssh_key {
    username   = var.admin_username
    public_key = file(var.ssh_public_key_path)
  }

  os_disk {
    caching              = "ReadWrite"
    storage_account_type = "Premium_LRS"
    disk_size_gb         = 128
  }

  source_image_reference {
    publisher = "Canonical"
    offer     = "0001-com-ubuntu-server-jammy"
    sku       = "22_04-lts-gen2"
    version   = "latest"
  }

  identity {
    type = "SystemAssigned"
  }

  tags = var.tags
}`,
    bicep: `param location string = resourceGroup().location
param vmName string
param adminUsername string
@secure()
param adminPassword string
param vmSize string = 'Standard_D4s_v3'

resource vm 'Microsoft.Compute/virtualMachines@2023-09-01' = {
  name: vmName
  location: location
  identity: {
    type: 'SystemAssigned'
  }
  properties: {
    hardwareProfile: {
      vmSize: vmSize
    }
    osProfile: {
      computerName: vmName
      adminUsername: adminUsername
      adminPassword: adminPassword
    }
    storageProfile: {
      imageReference: {
        publisher: 'Canonical'
        offer: '0001-com-ubuntu-server-jammy'
        sku: '22_04-lts-gen2'
        version: 'latest'
      }
      osDisk: {
        createOption: 'FromImage'
        managedDisk: {
          storageAccountType: 'Premium_LRS'
        }
      }
    }
    networkProfile: {
      networkInterfaces: [
        { id: networkInterface.id }
      ]
    }
  }
}`,
    arm: `{
  "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "parameters": {
    "vmName": { "type": "string" },
    "adminUsername": { "type": "string" },
    "adminPassword": { "type": "securestring" }
  },
  "resources": [{
    "type": "Microsoft.Compute/virtualMachines",
    "apiVersion": "2023-09-01",
    "name": "[parameters('vmName')]",
    "location": "[resourceGroup().location]",
    "properties": {
      "hardwareProfile": { "vmSize": "Standard_D4s_v3" },
      "osProfile": {
        "computerName": "[parameters('vmName')]",
        "adminUsername": "[parameters('adminUsername')]",
        "adminPassword": "[parameters('adminPassword')]"
      },
      "storageProfile": {
        "imageReference": {
          "publisher": "Canonical",
          "offer": "0001-com-ubuntu-server-jammy",
          "sku": "22_04-lts-gen2",
          "version": "latest"
        }
      }
    }
  }]
}`
  },
  'log-analytics': {
    terraform: `resource "azurerm_log_analytics_workspace" "main" {
  name                = "log-\${var.project}-\${var.environment}"
  location            = azurerm_resource_group.main.location
  resource_group_name = azurerm_resource_group.main.name
  sku                 = "PerGB2018"
  retention_in_days   = 30

  daily_quota_gb = 5

  tags = var.tags
}`,
    bicep: `param location string = resourceGroup().location
param workspaceName string
param retentionInDays int = 30

resource logAnalytics 'Microsoft.OperationalInsights/workspaces@2022-10-01' = {
  name: workspaceName
  location: location
  properties: {
    sku: {
      name: 'PerGB2018'
    }
    retentionInDays: retentionInDays
  }
}

output workspaceId string = logAnalytics.id
output customerId string = logAnalytics.properties.customerId`,
    arm: `{
  "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "parameters": {
    "workspaceName": { "type": "string" },
    "retentionInDays": { "type": "int", "defaultValue": 30 }
  },
  "resources": [{
    "type": "Microsoft.OperationalInsights/workspaces",
    "apiVersion": "2022-10-01",
    "name": "[parameters('workspaceName')]",
    "location": "[resourceGroup().location]",
    "properties": {
      "sku": { "name": "PerGB2018" },
      "retentionInDays": "[parameters('retentionInDays')]"
    }
  }]
}`
  },
  'app-insights': {
    terraform: `resource "azurerm_application_insights" "main" {
  name                = "appi-\${var.project}-\${var.environment}"
  location            = azurerm_resource_group.main.location
  resource_group_name = azurerm_resource_group.main.name
  workspace_id        = azurerm_log_analytics_workspace.main.id
  application_type    = "web"

  retention_in_days = 90

  tags = var.tags
}`,
    bicep: `param location string = resourceGroup().location
param appInsightsName string
param logAnalyticsWorkspaceId string

resource appInsights 'Microsoft.Insights/components@2020-02-02' = {
  name: appInsightsName
  location: location
  kind: 'web'
  properties: {
    Application_Type: 'web'
    WorkspaceResourceId: logAnalyticsWorkspaceId
    RetentionInDays: 90
  }
}

output instrumentationKey string = appInsights.properties.InstrumentationKey
output connectionString string = appInsights.properties.ConnectionString`,
    arm: `{
  "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "parameters": {
    "appInsightsName": { "type": "string" },
    "workspaceId": { "type": "string" }
  },
  "resources": [{
    "type": "Microsoft.Insights/components",
    "apiVersion": "2020-02-02",
    "name": "[parameters('appInsightsName')]",
    "location": "[resourceGroup().location]",
    "kind": "web",
    "properties": {
      "Application_Type": "web",
      "WorkspaceResourceId": "[parameters('workspaceId')]"
    }
  }]
}`
  },
  'redis-cache': {
    terraform: `resource "azurerm_redis_cache" "main" {
  name                = "redis-\${var.project}-\${var.environment}"
  location            = azurerm_resource_group.main.location
  resource_group_name = azurerm_resource_group.main.name
  capacity            = 2
  family              = "C"
  sku_name            = "Standard"
  enable_non_ssl_port = false
  minimum_tls_version = "1.2"

  redis_configuration {
    maxmemory_policy = "volatile-lru"
  }

  tags = var.tags
}`,
    bicep: `param location string = resourceGroup().location
param redisCacheName string

resource redisCache 'Microsoft.Cache/redis@2023-08-01' = {
  name: redisCacheName
  location: location
  properties: {
    sku: {
      name: 'Standard'
      family: 'C'
      capacity: 2
    }
    enableNonSslPort: false
    minimumTlsVersion: '1.2'
    redisConfiguration: {
      'maxmemory-policy': 'volatile-lru'
    }
  }
}

output hostName string = redisCache.properties.hostName`,
    arm: `{
  "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "parameters": {
    "redisCacheName": { "type": "string" }
  },
  "resources": [{
    "type": "Microsoft.Cache/redis",
    "apiVersion": "2023-08-01",
    "name": "[parameters('redisCacheName')]",
    "location": "[resourceGroup().location]",
    "properties": {
      "sku": { "name": "Standard", "family": "C", "capacity": 2 },
      "enableNonSslPort": false,
      "minimumTlsVersion": "1.2"
    }
  }]
}`
  },
  'event-hub-namespace': {
    terraform: `resource "azurerm_eventhub_namespace" "main" {
  name                = "evhns-\${var.project}-\${var.environment}"
  location            = azurerm_resource_group.main.location
  resource_group_name = azurerm_resource_group.main.name
  sku                 = "Standard"
  capacity            = 2

  auto_inflate_enabled     = true
  maximum_throughput_units = 10

  network_rulesets {
    default_action = "Deny"
    trusted_service_access_enabled = true
  }

  tags = var.tags
}`,
    bicep: `param location string = resourceGroup().location
param namespaceName string

resource eventHubNamespace 'Microsoft.EventHub/namespaces@2023-01-01-preview' = {
  name: namespaceName
  location: location
  sku: {
    name: 'Standard'
    tier: 'Standard'
    capacity: 2
  }
  properties: {
    isAutoInflateEnabled: true
    maximumThroughputUnits: 10
  }
}`,
    arm: `{
  "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "parameters": {
    "namespaceName": { "type": "string" }
  },
  "resources": [{
    "type": "Microsoft.EventHub/namespaces",
    "apiVersion": "2023-01-01-preview",
    "name": "[parameters('namespaceName')]",
    "location": "[resourceGroup().location]",
    "sku": { "name": "Standard", "tier": "Standard", "capacity": 2 },
    "properties": {
      "isAutoInflateEnabled": true,
      "maximumThroughputUnits": 10
    }
  }]
}`
  },
  'service-bus-namespace': {
    terraform: `resource "azurerm_servicebus_namespace" "main" {
  name                = "sbns-\${var.project}-\${var.environment}"
  location            = azurerm_resource_group.main.location
  resource_group_name = azurerm_resource_group.main.name
  sku                 = "Standard"

  tags = var.tags
}`,
    bicep: `param location string = resourceGroup().location
param namespaceName string

resource serviceBusNamespace 'Microsoft.ServiceBus/namespaces@2022-10-01-preview' = {
  name: namespaceName
  location: location
  sku: {
    name: 'Standard'
    tier: 'Standard'
  }
}`,
    arm: `{
  "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "parameters": {
    "namespaceName": { "type": "string" }
  },
  "resources": [{
    "type": "Microsoft.ServiceBus/namespaces",
    "apiVersion": "2022-10-01-preview",
    "name": "[parameters('namespaceName')]",
    "location": "[resourceGroup().location]",
    "sku": { "name": "Standard", "tier": "Standard" }
  }]
}`
  }
};

// Generate generic template based on namespace
function generateGenericTemplate(resource) {
  const namespace = resource.namespace;
  const parts = namespace.split('/');
  const provider = parts[0];
  const resourceType = parts.slice(1).join('/');
  const resourceName = resource.id.replace(/-/g, '_');
  const prefix = resource.prefix.replace('-', '');

  return {
    terraform: `resource "azurerm_${resourceName}" "main" {
  name                = "${prefix}-\${var.project}-\${var.environment}"
  location            = azurerm_resource_group.main.location
  resource_group_name = azurerm_resource_group.main.name

  tags = var.tags
}`,
    bicep: `param location string = resourceGroup().location
param name string

resource ${resourceName.replace(/_/g, '')} '${namespace}@2023-01-01' = {
  name: name
  location: location
  properties: {}
}`,
    arm: `{
  "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "parameters": {
    "name": { "type": "string" },
    "location": { "type": "string", "defaultValue": "[resourceGroup().location]" }
  },
  "resources": [{
    "type": "${namespace}",
    "apiVersion": "2023-01-01",
    "name": "[parameters('name')]",
    "location": "[parameters('location')]",
    "properties": {}
  }]
}`
  };
}

// Update each resource
let updatedCount = 0;
resources.forEach(resource => {
  // Use specific template if available, otherwise generate generic
  const template = codeTemplates[resource.id] || generateGenericTemplate(resource);

  resource.code = {
    terraform: template.terraform,
    bicep: template.bicep,
    arm: template.arm
  };

  updatedCount++;
});

// Write the updated resources file
fs.writeFileSync('data/resources.json', JSON.stringify(resources, null, 2));
console.log('Updated code templates for', updatedCount, 'resources');
