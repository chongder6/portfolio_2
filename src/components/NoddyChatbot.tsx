/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
// @ts-nocheck
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Bot, Sparkles, Loader2, ArrowRight } from 'lucide-react';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export function NoddyChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: "Hi there! I'm Noddy, your custom AI guide. Ask me anything about the developer, our projects, or how to submit an inquiry!",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasUnread, setHasUnread] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setHasUnread(false);
      // Focus input when chat opens
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const query = input.trim();
    if (!query || isLoading) return;

    const userMsg: ChatMessage = {
      role: 'user',
      content: query,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chatbot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(m => ({
            role: m.role,
            content: m.content
          }))
        })
      });

      if (!response.ok) {
        throw new Error('Server returned an error');
      }

      const data = await response.json();
      
      const noddyResponse: ChatMessage = {
        role: 'assistant',
        content: data.text || "Hello! Try asking me anything else.",
        timestamp: new Date()
      };

      setMessages(prev => [...prev, noddyResponse]);
      if (!isOpen) {
        setHasUnread(true);
      }
    } catch {
      const errorResponse: ChatMessage = {
        role: 'assistant',
        content: "I'm having trouble reaching my server brain right now. Please test again in a few seconds!",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorResponse]);
      if (!isOpen) {
        setHasUnread(true);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      
      {/* 1. Chat Widget Dialog Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 30 }}
            transition={{ type: 'spring', damping: 20, stiffness: 260 }}
            className="mb-4 w-80 sm:w-96 h-[460px] max-h-[75vh] flex flex-col rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950/95 backdrop-blur-md overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/50 p-4 shrink-0 dark:border-slate-900 dark:bg-slate-900/60">
              <div className="flex items-center space-x-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-500">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="text-left">
                  <div className="flex items-center space-x-1.5">
                    <span className="font-display text-sm font-bold text-slate-900 dark:text-slate-50">Noddy</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  </div>
                  <p className="font-mono text-[9px] uppercase tracking-wider text-slate-400 font-bold">AI Assistant</p>
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-450 dark:text-slate-500 rounded-lg transition-colors"
                aria-label="Minimize Chat Window"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Chat Messages Feed Area */}
            <div className="flex-grow p-4 overflow-y-auto custom-scrollbar space-y-4">
              {messages.map((msg, idx) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={idx}
                    className={`flex items-start gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    {!isUser && (
                      <div className="h-7 w-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center justify-center shrink-0">
                        <Bot className="h-3.5 w-3.5" />
                      </div>
                    )}
                    
                    <div className={`max-w-[80%] rounded-2xl p-3 text-xs leading-relaxed text-left ${
                      isUser
                        ? 'bg-emerald-500 text-white rounded-tr-none'
                        : 'bg-slate-105 border border-slate-200/50 dark:bg-slate-900 dark:border-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-none'
                    }`}>
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                      <span className={`block font-mono text-[8px] mt-1.5 text-right ${
                        isUser ? 'text-emerald-100' : 'text-slate-400 dark:text-slate-550'
                      }`}>
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Loader response state */}
              {isLoading && (
                <div className="flex items-start gap-2.5 justify-start">
                  <div className="h-7 w-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center justify-center shrink-0">
                    <Bot className="h-3.5 w-3.5" />
                  </div>
                  <div className="bg-slate-105 border border-slate-200/50 dark:bg-slate-900 dark:border-slate-800 p-3 rounded-2xl rounded-tl-none flex items-center space-x-2">
                    <Loader2 className="h-3.5 w-3.5 text-emerald-500 animate-spin" />
                    <span className="font-mono text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Noddy is thinking...</span>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input Form */}
            <form
              onSubmit={handleSendMessage}
              className="border-t border-slate-100 p-3 bg-white dark:border-slate-900 dark:bg-slate-950 shrink-0 flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything..."
                maxLength={400}
                disabled={isLoading}
                className="flex-grow rounded-xl border border-slate-200 bg-slate-50/50 py-2 px-3 file:font-sans text-xs transition-colors focus:border-emerald-500 focus:bg-white dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 placeholder-slate-400"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="h-8 w-8 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-200 disabled:text-slate-400 text-white flex items-center justify-center shrink-0 transition-all cursor-pointer active:scale-95"
                aria-label="Send query"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Chat Bubble Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative group h-12 w-12 rounded-full bg-emerald-500 hover:bg-emerald-600 flex items-center justify-center text-white shadow-xl cursor-pointer"
        aria-label="Open Noddy Chat Service"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close-icon"
              initial={{ rotate: -95, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 95, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X className="h-5 w-5" />
            </motion.div>
          ) : (
            <motion.div
              key="chat-icon"
              initial={{ rotate: 95, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -95, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="flex items-center justify-center"
            >
              <MessageSquare className="h-5 w-5" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hover/Unread indicators */}
        {hasUnread && !isOpen && (
          <span className="absolute top-0 right-0 h-3 w-3 rounded-full bg-red-500 border-2 border-white dark:border-slate-950 animate-bounce" />
        )}

        <div className="absolute right-14 scale-0 group-hover:scale-100 origin-right transition-all bg-slate-900 text-white text-[10px] uppercase font-mono tracking-wider font-bold py-1.5 px-3 rounded-lg shadow-lg pointer-events-none select-none whitespace-nowrap">
          Chat with Noddy!
        </div>
      </motion.button>

    </div>
  );
}
