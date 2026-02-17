import { useState } from "react";

interface Props {
  onSend: (message: string) => void;
}

export default function MessageInput({ onSend }: Props) {
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (!message.trim()) return;
    onSend(message);
    setMessage("");
  };

  return (
    <div className="flex gap-2 p-4">
      <input
        className="flex-1 p-2 rounded-lg bg-white/20 text-white"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type your message..."
      />
      <button
        onClick={handleSubmit}
        className="px-4 py-2 bg-purple-600 rounded-lg text-white"
      >
        Send
      </button>
    </div>
  );
}
