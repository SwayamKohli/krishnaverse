import React from "react";

/* =========================
   Message Type (IMPORTANT)
========================= */
export type Message = {
  sender: "user" | "Krishna";
  text: string;
};

/* =========================
   Props Type
========================= */
type ChatWindowProps = {
  messages: Message[];
};

/* ========================
   Component
========================= */
export default function ChatWindow({ messages }: ChatWindowProps) {
  return (
    <div className="w-full max-w-2xl mx-auto space-y-4 p-4">
      {messages.map((msg, index) => {
        const isUser = msg.sender === "user";

        return (
          <div
            key={index}
            className={`p-4 rounded-2xl backdrop-blur-md shadow-lg
              ${
                isUser
                  ? "bg-purple-600/40 text-white text-right"
                  : "bg-white/10 text-white text-left"
              }`}
          >
            <div className="text-sm opacity-70 mb-1">
              {msg.sender}
            </div>

            <div className="text-lg">
              {msg.text}
            </div>
          </div>
        );
      })}
    </div>
  );
}
