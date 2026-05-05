"use client";

import { useState } from "react";
import ZoeLogo from "@/Components/ZoeLogo";
import ChatContainer from "@/Components/ChatContainer";
import ChatInput from "@/Components/ChatInput";
import { Message } from "@/Components/ChatMessage";

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async (text?: string) => {
    const userText = (text ?? input).trim();
    if (!userText || isLoading) return;

    setInput("");
    setIsLoading(true);

    // 1. Add user message to UI immediately
    const userMessage: Message = { role: "user", content: userText };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      if (!res.ok) {
        throw new Error(`Server responded with ${res.status}`);
      }

      const data = await res.json();
      const aiReply: Message = { 
        role: "ai", 
        content: data.reply ?? "Sorry, something went wrong." 
      };

      setMessages((prev) => [...prev, aiReply]);
    } catch (error) {
      console.error("Frontend Error:", error);
      setMessages((prev) => [
        ...prev,
        { role: "ai", content: "Hmm, I had trouble connecting. Please check your connection or API key." },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen bg-[#0a0a0f] flex flex-col relative overflow-hidden text-white">
      {/* Background blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-violet-600 rounded-full opacity-[0.08] blur-[80px] animate-float-slow" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-pink-500 rounded-full opacity-[0.08] blur-[80px] animate-float-slower" />
        <div className="absolute top-1/2 left-1/2 w-60 h-60 bg-cyan-500 rounded-full opacity-[0.05] blur-[80px] animate-float" />
      </div>


      <header className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.06] bg-[#0a0a0f]/80 backdrop-blur-xl relative z-10">
        <ZoeLogo />
        <span className="text-[11px] text-white/30 bg-violet-500/10 border border-violet-500/20 px-2.5 py-1 rounded-full tracking-wide">
          Powered by Faizan Ahmed
        </span>
      </header>

      <ChatContainer
        messages={messages}
        isLoading={isLoading}
        onStarter={(text) => sendMessage(text)}
      />

      <ChatInput
        value={input}
        onChange={setInput}
        onSend={() => sendMessage()}
        disabled={isLoading}
      />
    </div>
  );
}