"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { MessageSquare, Send, X, Bot } from "lucide-react";
import { cn } from "@/lib/utils";
import Markdown from "react-markdown";

interface Message {
  role: "user" | "assistant";
  content: string;
  sources?: { name: string; url: string }[];
}

function BubbleLoader() {
  return (
    <div className="flex items-center gap-1.5 px-1 py-1">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="inline-block size-1.5 rounded-full bg-saffron/60"
          style={{ animation: `pulse-glow 1s ease-in-out ${i * 0.15}s infinite` }}
        />
      ))}
    </div>
  );
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hello! I'm the Bharat Meridian assistant. Ask me anything about India's global rankings, indicators, or development data.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const scrollToBottom = useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, scrollToBottom]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || isLoading) return;

    const userMessage: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const history = messages.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history }),
      });

      if (!res.ok) throw new Error("Request failed");

      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.response,
          sources: data.sources,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Sorry, I couldn't process that request. Please try again later.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const panelVariants = prefersReducedMotion
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        hidden: { opacity: 0, y: 20, scale: 0.95 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring" as const, damping: 25, stiffness: 300 } },
        exit: { opacity: 0, y: 20, scale: 0.95, transition: { duration: 0.15 } },
      };

  const buttonVariants = prefersReducedMotion
    ? { tap: {} }
    : { tap: { scale: 0.9 } };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="chat-panel"
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={cn(
              "fixed bottom-20 right-4 z-50 flex flex-col overflow-hidden rounded-2xl border border-horizon/60 bg-panel shadow-2xl shadow-ink/80",
              "w-[calc(100vw-2rem)] sm:w-[400px]",
              "max-h-[calc(100dvh-7rem)]"
            )}
          >
            <div className="flex items-center justify-between border-b border-horizon/40 bg-ink/80 px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="flex size-8 items-center justify-center rounded-lg bg-saffron/15">
                  <Bot className="size-4 text-saffron" />
                </div>
                <div>
                  <h3 className="font-heading text-sm font-semibold text-paper">
                    Meridian AI
                  </h3>
                  <p className="text-[10px] text-paper-muted">
                    India data assistant
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="flex size-8 items-center justify-center rounded-lg text-paper-muted transition-colors hover:bg-horizon/50 hover:text-paper"
                aria-label="Close chat"
              >
                <X className="size-4" />
              </button>
            </div>

            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto px-4 py-4 space-y-4"
            >
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={cn(
                    "flex",
                    msg.role === "user" ? "justify-end" : "justify-start"
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                      msg.role === "user"
                        ? "bg-saffron/20 text-paper rounded-br-md"
                        : "bg-horizon/50 text-paper rounded-bl-md"
                    )}
                  >
                    {msg.role === "user" ? (
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                    ) : (
                      <div className="prose prose-invert prose-sm max-w-none prose-p:my-1 prose-headings:my-2 prose-ul:my-1 prose-ol:my-1 prose-li:my-0 prose-strong:text-paper prose-a:text-saffron hover:prose-a:text-saffron/80 prose-code:text-emerald prose-code:bg-horizon/40 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-code:text-xs prose-pre:bg-ink/50 prose-pre:border prose-pre:border-horizon/40">
                        <Markdown>{msg.content}</Markdown>
                      </div>
                    )}
                    {msg.sources && msg.sources.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5 border-t border-horizon/30 pt-2">
                        {msg.sources.map((src, j) => (
                          <a
                            key={j}
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block rounded-full bg-horizon/60 px-2 py-0.5 text-[10px] text-paper-muted transition-colors hover:bg-saffron/20 hover:text-saffron"
                          >
                            {src.name}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-md bg-horizon/50 px-4 py-2.5">
                    <BubbleLoader />
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-horizon/40 bg-ink/60 p-3">
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about India's rankings..."
                  disabled={isLoading}
                  className="flex-1 rounded-xl bg-horizon/40 px-4 py-2.5 text-sm text-paper placeholder-paper-muted outline-none transition-colors focus:bg-horizon/60 focus:ring-1 focus:ring-saffron/40 disabled:opacity-50"
                />
                <button
                  onClick={sendMessage}
                  disabled={!input.trim() || isLoading}
                  className="flex size-10 items-center justify-center rounded-xl bg-saffron text-ink transition-all hover:bg-saffron/90 disabled:opacity-30 disabled:hover:bg-saffron"
                  aria-label="Send message"
                >
                  <Send className="size-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen((prev) => !prev)}
        variants={buttonVariants}
        whileTap="tap"
        className={cn(
          "fixed bottom-6 right-6 z-50 flex size-14 items-center justify-center rounded-2xl shadow-lg transition-colors",
          isOpen
            ? "bg-horizon text-paper shadow-horizon/40"
            : "bg-saffron text-ink shadow-saffron/30 hover:bg-saffron/90"
        )}
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isOpen ? (
            <motion.div
              key="close"
              initial={prefersReducedMotion ? undefined : { rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X className="size-5" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={prefersReducedMotion ? undefined : { rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { rotate: -90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <MessageSquare className="size-5" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </>
  );
}
