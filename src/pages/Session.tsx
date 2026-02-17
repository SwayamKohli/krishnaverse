import { useState } from "react";
import ChatWindow from "../components/ChatWindow";
import type { Message } from "../components/ChatWindow";
import BackgroundLayer from "../components/BackgroundLayer";

export default function Session() {
  const [mood, setMood] = useState("calm");


  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "Krishna",
      text: "Welcome. Share what weighs upon your heart.",
    },
  ]);

  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const newUserMessage: Message = {
      sender: "user",
      text: input,
    };

    const krishnaReply: Message = {
      sender: "Krishna",
      text: "Your thoughts are heard. Seek clarity within.",
    };

    setMessages((prev) => [...prev, newUserMessage, krishnaReply]);
    setInput("");
  };

  return (
    <div className="relative min-h-screen overflow-hidden text-white flex flex-col items-center justify-center gap-6 p-6">
      <BackgroundLayer mood={mood} />

      <h1 className="text-3xl font-semibold relative z-10">
        KrishnaVerse Session
      </h1>

      <ChatWindow messages={messages} />

      <div className="w-full max-w-2xl flex gap-4 relative z-10">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Speak your thoughts..."
          className="flex-1 px-4 py-3 rounded-xl bg-white/10 backdrop-blur-md outline-none"
        />
        <button
          onClick={handleSend}
          className="px-6 py-3 bg-indigo-600 rounded-xl hover:bg-indigo-700 transition"
        >
          Send
        </button>
      </div>
    </div>
  );
}
