// Pendo Track Agent: records the Tripwise Assistant's prompts and replies in Pendo.
// The Pendo agent is loaded outside this bundle, so every call checks that it is there.
export const TRIPWISE_ASSISTANT_AGENT_ID = "18Yhr2zfQferdl17oRQgt70jcrY";

export type AgentEventType = "prompt" | "agent_response" | "user_reaction";

export interface AgentEventMetadata {
  agentId: string;
  conversationId: string;
  messageId: string;
  content: string;
  modelUsed?: string;
  suggestedPrompt?: boolean;
  toolsUsed?: string[];
  fileUploaded?: boolean;
}

declare global {
  interface Window {
    pendo?: {
      trackAgent?: (eventType: AgentEventType, metadata: AgentEventMetadata) => void;
    };
  }
}

/** Sends one Track Agent event to Pendo, and never lets analytics break the app. */
export function trackAgent(eventType: AgentEventType, metadata: AgentEventMetadata): void {
  try {
    window.pendo?.trackAgent?.(eventType, metadata);
  } catch {
    // Analytics must never interrupt the conversation.
  }
}
