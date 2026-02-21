import { useState, useEffect } from "react";
import ChatWindow, { type Message } from "../components/ChatWindow";
import BackgroundLayer from "../components/BackgroundLayer";
import { fetchGuidanceAndSaveSession } from "../services/guidanceService";

export default function Session() {
  const [mood, setMood] = useState("reflection");
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "Krishna",
      text: "Welcome. Share what weighs upon your heart.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      // 🔥 Call YOUR backend service
      const { aiResponse, moodState } = await fetchGuidanceAndSaveSession(input);
      
      // Update mood for background/music
      setMood(moodState);

      // Add AI response
      const krishnaReply: Message = { sender: "Krishna", text: aiResponse };
      setMessages((prev) => [...prev, krishnaReply]);
    } catch (error) {
      console.error("AI failed:", error);
      const fallback: Message = {
        sender: "Krishna",
        text: "Breathe. The path reveals itself in stillness.",
      };
      setMessages((prev) => [...prev, fallback]);
    } finally {
      setIsLoading(false);
    }
  };

  // Allow Enter key to send
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [input, isLoading]);

  return (
    <div className="relative min-h-screen overflow-hidden text-white flex flex-col items-center justify-center gap-6 p-6">
      <BackgroundLayer mood={mood} />

      <h1 className="text-3xl font-semibold relative z-10">KrishnaVerse</h1>

      <div className="w-full max-w-2xl flex-1 overflow-y-auto pb-4">
        <ChatWindow messages={messages} />
      </div>

      <div className="w-full max-w-2xl flex gap-4 relative z-10 mb-6">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Speak your thoughts..."
          className="flex-1 px-4 py-3 rounded-xl bg-white/10 backdrop-blur-md outline-none text-white"
          disabled={isLoading}
        />
        <button
          onClick={handleSend}
          disabled={isLoading}
          className="px-6 py-3 bg-indigo-600 rounded-xl hover:bg-indigo-700 transition disabled:opacity-50"
        >
          {isLoading ? "Listening..." : "Send"}
        </button>
      </div>
    </div>
  );
}