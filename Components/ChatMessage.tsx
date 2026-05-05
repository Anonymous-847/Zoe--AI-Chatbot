"use client"
import { useEffect, useRef } from "react";
 
export type Message = {
  role: "user" | "ai";
  content: string;
};
 
function formatText(text: string): string {
  text = text.replace(
    /```(\w*)\n?([\s\S]*?)```/g,
    (_, _lang, code) =>
      `<pre class="bg-black/30 border border-white/10 rounded-lg p-3 overflow-x-auto text-xs my-2 font-mono"><code>${escHtml(code.trim())}</code></pre>`
  );
  text = text.replace(/`([^`]+)`/g, '<code class="bg-violet-500/20 px-1 rounded text-xs">$1</code>');
  text = text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  text = text.replace(/\*(.+?)\*/g, "<em>$1</em>");
  text = text.replace(/^#{1,3} (.+)$/gm, "<strong>$1</strong>");
  text = text.replace(/^[-*] (.+)$/gm, "• $1");
  text = text.replace(/\n/g, "<br/>");
  return text;
}
 
function escHtml(t: string) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
 
function TypingIndicator() {
  return (
    <div className="flex gap-1.5 items-center px-4 py-3.5">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-bounce"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </div>
  );
}
 
type Props = {
  message: Message;
  isTyping?: boolean;
};
 
export default function ChatMessage({ message, isTyping }: Props) {
  const isAI = message.role === "ai";
 
  return (
    <div
      className={`flex gap-2.5 animate-msg-in ${isAI ? "flex-row" : "flex-row-reverse"}`}
    >
      {/* Avatar */}
      <div
        className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold mt-0.5 font-syne ${
          isAI
            ? "bg-gradient-to-br from-violet-500 to-pink-500 text-white shadow-[0_0_12px_rgba(120,80,255,0.4)]"
            : "bg-white/10 text-white/50 border border-white/10"
        }`}
      >
        {isAI ? "Z" : "U"}
      </div>
 
      {/* Bubble */}
      <div
        className={`max-w-[calc(100%-60px)] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
          isAI
            ? "bg-[#1c1c28] border border-white/7 rounded-tl-sm text-[#f0eeff]"
            : "bg-gradient-to-br from-violet-600 to-purple-500 text-white rounded-tr-sm"
        }`}
      >
        {isTyping ? (
          <TypingIndicator />
        ) : (
          <span dangerouslySetInnerHTML={{ __html: formatText(message.content) }} />
        )}
      </div>
    </div>
  );
}