import { ConversationMessage as Message } from "@/types/conversation";

import ConversationMessage from "./ConversationMessage";

type Props = {
  messages: Message[];
};

export default function ConversationHistory({
  messages,
}: Props) {
  if (messages.length === 0) {
    return null;
  }

  return (
    <div className="space-y-5">
      {messages.map((message) => (
        <ConversationMessage
          key={message.id}
          message={message}
        />
      ))}
    </div>
  );
}