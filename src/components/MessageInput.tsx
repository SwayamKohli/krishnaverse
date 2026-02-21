import { useState, useEffect, useRef } from "react";

interface Props {
  onSend: (message: string) => void;
  isLoading?: boolean;
}

export default function MessageInput({ onSend, isLoading = false }: Props) {
  const [message, setMessage] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = () => {
    if (!message.trim() || isLoading) return;
    onSend(message);
    setMessage("");
  };

  // Auto-focus on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div className="flex gap-2 w-full">
      <input
        ref={inputRef}
        className="flex-1 p-3 rounded-xl bg-white/20 text-white placeholder-white/70 outline-none transition-all
                   focus:ring-2 focus:ring-indigo-400/50 focus:bg-white/30"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Speak your thoughts..."
        disabled={isLoading}
        onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSubmit()}
      />
      <button
        onClick={handleSubmit}
        disabled={isLoading}
        className="px-5 py-3 bg-indigo-600 rounded-xl text-white font-medium
                   hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? "Listening..." : "Send"}
      </button>
    </div>
  );
}