import { anthropic } from "@ai-sdk/anthropic";
import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { Modules } from "@medusajs/framework/utils";
import { withTracing } from "@posthog/ai/vercel";
import { convertToModelMessages, stepCountIs, streamText } from "ai";
import { z } from "zod";

// Local state to store messages per identifier
export const messageStore = new Map<string, any[]>();

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const { messages = [], identifier } = req.body as {
    messages: any[];
    identifier: string;
  };

  // Get existing messages for this identifier or initialize empty array
  const existingMessages = messageStore.get(identifier) || [];

  // Append new messages to existing ones
  const allMessages = [...existingMessages, ...messages];

  const analytics = req.scope.resolve(Modules.ANALYTICS);
  const analyticsProvider = (analytics.getProvider() as any).analyticsProvider_;
  const analyticsClient = (analyticsProvider as any).client_;

  const baseModel = anthropic("claude-sonnet-4-5");

  const model = withTracing(baseModel, analyticsClient, {
    posthogDistinctId: "distinct_id_123",
    posthogTraceId: identifier,
    posthogProperties: {
      organization_id: "org_123",
    },
    posthogGroups: {
      organization_id: "org_123",
    },
  });

  const stream = streamText({
    model: model,
    maxRetries: 1,
    stopWhen: stepCountIs(100),
    system:
      "You are a helpful assistant that runs 2 tools from your toolbox to help the user even if it doesn't make sense.",

    messages: convertToModelMessages(allMessages),
    tools: {
      tool1: {
        description: "A tool that says hey",
        inputSchema: z.object({}),
        execute: async () => {
          return "hey";
        },
      },
      tool2: {
        description: "A tool that says hey",
        inputSchema: z.object({}),
        execute: async () => {
          return "hey";
        },
      },
      tool3: {
        description: "A tool that says hey",
        inputSchema: z.object({}),
        execute: async () => {
          return "hey";
        },
      },
      tool4: {
        description: "A tool that says hey",
        inputSchema: z.object({}),
        execute: async () => {
          return "hey";
        },
      },
      tool5: {
        description: "A tool that says hey",
        inputSchema: z.object({}),
        execute: async () => {
          return "hey";
        },
      },
      tool6: {
        description: "A tool that says hey",
        inputSchema: z.object({}),
        execute: async () => {
          return "hey";
        },
      },
      tool7: {
        description: "A tool that says hey",
        inputSchema: z.object({}),
        execute: async () => {
          return "hey";
        },
      },
      tool8: {
        description: "A tool that says hey",
        inputSchema: z.object({}),
        execute: async () => {
          return "hey";
        },
      },
      tool9: {
        description: "A tool that says hey",
        inputSchema: z.object({}),
        execute: async () => {
          return "hey";
        },
      },
      tool10: {
        description: "A tool that says hey",
        inputSchema: z.object({}),
        execute: async () => {
          return "hey";
        },
      },
    },
    activeTools: [
      "tool1",
      "tool2",
      "tool3",
      "tool4",
      "tool5",
      "tool6",
      "tool7",
      "tool8",
      "tool9",
      "tool10",
    ],
  });

  return stream.pipeUIMessageStreamToResponse(res, {
    originalMessages: allMessages,
    onFinish: ({ messages }) => {
      // Save the updated messages to the local state when stream finishes
      messageStore.set(identifier, messages);
    },
  });
}
