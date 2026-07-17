export interface ConversationMessage {
  id: string;

  role: "user" | "assistant";

  transcript?: string;

  understood?: string;

  content: string;
}