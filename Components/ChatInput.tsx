"use client"
import { useRef, useEffect, KeyboardEvent } from "react";

type Props = {
  value: string;
  onChange: (val: string) => void;
  onSend: () => void;
  disabled: boolean;
};

export default function ChatInput({ value, onChange, onSend, disabled }: Props) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        Math.min(textareaRef.current.scrollHeight, 120) + "px";
    }
  }, [value]);

  const handleKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  return (
    <div className="px-4 pb-5 pt-2 relative z-10 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/95 to-transparent">
      <div
        className={`max-w-2xl mx-auto flex items-end gap-2 bg-[#1c1c28] rounded-2xl px-4 py-1.5 border transition-all duration-200 ${
          disabled
            ? "border-white/5"
            : "border-white/7 focus-within:border-violet-500/40 focus-within:shadow-[0_0_0_3px_rgba(120,80,255,0.1)]"
        }`}
      >
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKey}
          disabled={disabled}
          rows={1}
          placeholder="Message Zoe..."
          className="flex-1 bg-transparent border-none outline-none text-[#f0eeff] placeholder-white/25 text-sm py-2.5 resize-none max-h-[120px] leading-relaxed font-dm-sans disabled:opacity-50"
        />
        <button
          onClick={onSend}
          disabled={disabled || !value.trim()}
          className="w-9 h-9 mb-1 rounded-[10px] bg-gradient-to-br from-violet-600 to-purple-500 text-white flex items-center justify-center flex-shrink-0 transition-all duration-200 hover:scale-105 hover:shadow-[0_0_16px_rgba(120,80,255,0.5)] disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          <svg
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>
      </div>
      <p className="text-center text-[11px] text-white/20 mt-2">
        Enter to send · Shift+Enter for new line
      </p>
    </div>
  );
}