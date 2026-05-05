"use client"
import { useEffect, useRef } from "react";
import ChatMessage, { Message } from "@/Components/ChatMessage";
 
const STARTERS = [
  "✦ Write a short poem about the cosmos",
  "✦ Explain quantum computing simply",
  "✦ Give me 5 creative startup ideas",
  "✦ What's the best way to learn a new language?",
];
 
type Props = {
  messages: Message[];
  isLoading: boolean;
  onStarter: (text: string) => void;
};
 
export default function ChatContainer({ messages, isLoading, onStarter }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);
 
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);
 
  if (messages.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center px-4 text-center">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-white text-4xl font-extrabold mb-5 shadow-[0_0_40px_rgba(120,80,255,0.5)] animate-pulse-glow font-syne">
          Z
        </div>
        <h1 className="font-syne font-extrabold text-2xl bg-gradient-to-r from-violet-200 to-pink-200 bg-clip-text text-transparent mb-2">
          Hi, I'm Zoe
        </h1>
        <p className="text-sm text-white/40 max-w-xs leading-relaxed mb-7">
          Your intelligent AI assistant. Ask me anything — from creative ideas to technical help.
        </p>
        <div className="flex flex-col gap-2 w-full max-w-sm">
          {STARTERS.map((s) => (
            <button
              key={s}
              onClick={() => onStarter(s.replace(/^✦\s*/, ""))}
              className="bg-[#181820] border border-white/7 rounded-xl px-4 py-3 text-sm text-white/50 text-left hover:border-violet-500/30 hover:bg-violet-500/8 hover:text-white/80 hover:translate-x-1 transition-all duration-200"
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    );
  }
 
  return (
    <div className="flex-1 overflow-y-auto px-4 py-5 scroll-smooth scrollbar-thin scrollbar-thumb-violet-500/20 scrollbar-track-transparent">
      <div className="max-w-2xl mx-auto flex flex-col gap-4">
        {messages.map((msg, i) => (
          <ChatMessage key={i} message={msg} />
        ))}
        {isLoading && (
          <ChatMessage
            message={{ role: "ai", content: "" }}
            isTyping
          />
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}