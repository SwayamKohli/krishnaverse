import { useState } from "react";

interface Props {
  onSend: (message: string) => void;
  isLoading?: boolean;
}

export default function MessageInput({ onSend, isLoading = false }: Props) {
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (!message.trim() || isLoading) return;
    onSend(message);
    setMessage("");
  };

  return (
    <div className="flex gap-2">
      <input
        className="flex-1 p-3 rounded-xl bg-white/20 text-white placeholder-white/70"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type your message..."
        disabled={isLoading}
      />
      <button
        onClick={handleSubmit}
        disabled={isLoading}
        className="px-5 py-3 bg-indigo-600 rounded-xl text-white disabled:opacity-50"
      >
        {isLoading ? "Listening..." : "Send"}
      </button>
    </div>
  );
}