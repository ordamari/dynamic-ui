import type LlmMessage from "@/types/llm-message";
import type UserMessage from "@/types/user-message";

export type ChatMessage = LlmMessage | UserMessage;

export type ConversationEntry =
    | {
          id: string;
          role: "user";
          message: UserMessage;
      }
    | {
          id: string;
          role: "assistant";
          message: LlmMessage;
      };
