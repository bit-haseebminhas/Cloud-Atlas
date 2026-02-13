import Anthropic from "@anthropic-ai/sdk";
import { NextRequest } from "next/server";
import { CloudProvider } from "@/types/resource";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

interface ResourceContext {
  name: string;
  description: string;
  namespace?: string; // Azure namespace
  serviceNamespace?: string; // AWS service namespace
  serviceId?: string; // GCP service ID
  category: string;
  cloudProvider: CloudProvider;
  naming: {
    convention: string;
    length: string;
    validCharacters: string;
    scope: string;
  };
}

export async function POST(request: NextRequest) {
  try {
    const { message, resource } = (await request.json()) as {
      message: string;
      resource: ResourceContext;
    };

    if (!message || !resource) {
      return new Response(
        JSON.stringify({ error: "Message and resource are required" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return new Response(
        JSON.stringify({ error: "API key not configured" }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    const systemPrompt = resource.cloudProvider === "azure"
      ? getAzureSystemPrompt(resource)
      : resource.cloudProvider === "gcp"
      ? getGcpSystemPrompt(resource)
      : getAwsSystemPrompt(resource);

    const stream = await anthropic.messages.stream({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: systemPrompt,
      messages: [{ role: "user", content: message }],
    });

    // Create a readable stream from the Anthropic response
    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        for await (const event of stream) {
          if (
            event.type === "content_block_delta" &&
            event.delta.type === "text_delta"
          ) {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        controller.close();
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Transfer-Encoding": "chunked",
      },
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

function getAzureSystemPrompt(resource: ResourceContext): string {
  return `You are an Azure expert assistant helping users understand ${resource.name}.

Context about this Azure service:
- Description: ${resource.description}
- Namespace: ${resource.namespace || "N/A"}
- Category: ${resource.category}
- Naming convention: ${resource.naming.convention}
- Name length: ${resource.naming.length}
- Valid characters: ${resource.naming.validCharacters}
- Scope: ${resource.naming.scope}

Provide helpful, accurate information about this Azure service. Keep responses concise but informative. Include Azure CLI commands, Azure PowerShell commands, best practices, or Terraform/Bicep examples when relevant. Format your responses with markdown for better readability.`;
}

function getAwsSystemPrompt(resource: ResourceContext): string {
  return `You are an AWS expert assistant helping users understand ${resource.name}.

Context about this AWS service:
- Description: ${resource.description}
- Service Namespace: ${resource.serviceNamespace || "N/A"}
- Category: ${resource.category}
- Naming convention: ${resource.naming.convention}
- Name length: ${resource.naming.length}
- Valid characters: ${resource.naming.validCharacters}
- Scope: ${resource.naming.scope}

Provide helpful, accurate information about this AWS service. Keep responses concise but informative. Include AWS CLI commands, best practices, or Terraform/CloudFormation/CDK examples when relevant. Format your responses with markdown for better readability.`;
}

function getGcpSystemPrompt(resource: ResourceContext): string {
  return `You are a Google Cloud Platform expert assistant helping users understand ${resource.name}.

Context about this GCP service:
- Description: ${resource.description}
- Service ID: ${resource.serviceId || "N/A"}
- Category: ${resource.category}
- Naming convention: ${resource.naming.convention}
- Name length: ${resource.naming.length}
- Valid characters: ${resource.naming.validCharacters}
- Scope: ${resource.naming.scope}

Provide helpful, accurate information about this GCP service. Keep responses concise but informative. Include gcloud CLI commands, best practices, or Terraform/Deployment Manager examples when relevant. Format your responses with markdown for better readability.`;
}
