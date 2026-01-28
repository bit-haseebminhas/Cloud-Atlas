import Anthropic from "@anthropic-ai/sdk";
import { NextRequest } from "next/server";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

interface ResourceContext {
  name: string;
  description: string;
  namespace: string;
  category: string;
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

    const systemPrompt = `You are an Azure expert assistant helping users understand ${resource.name}.

Context about this service:
- Description: ${resource.description}
- Namespace: ${resource.namespace}
- Category: ${resource.category}
- Naming convention: ${resource.naming.convention}
- Name length: ${resource.naming.length}
- Valid characters: ${resource.naming.validCharacters}
- Scope: ${resource.naming.scope}

Provide helpful, accurate information about this Azure service. Keep responses concise but informative. Include CLI commands, best practices, or code examples when relevant. Format your responses with markdown for better readability.`;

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
