import { ConversationMessage as Message } from "@/types/conversation";

type Props = {
  message: Message;
};

export default function ConversationMessage({ message }: Props) {
  if (message.role === "user") {
    return (
      <div className="space-y-3 rounded-2xl bg-zinc-900 p-5">
        <div>
          <h3 className="font-semibold text-blue-400">🎤 You</h3>

          <p className="mt-2 text-zinc-300">
            {message.transcript}
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-yellow-400">
            ✨ Understood
          </h3>

          <p className="mt-2 text-white">
            {message.understood}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-zinc-800 p-5">
      <h3 className="font-semibold text-green-400">
        🤖 Unmute AI
      </h3>

      <p className="mt-2 whitespace-pre-wrap text-white">
        {message.content}
      </p>
    </div>
  );
}