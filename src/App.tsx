/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Waves, Droplets, Wind, Send, Sparkles, BookOpen, Info } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Welcome. We are exploring the profound parallels between the Spirit hovering over the deep in Genesis and the manifestations of Christ over the waters. How can we delve deeper into these mysteries today?"
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          {
            role: 'user',
            parts: [{ text: `You are a profound theologian and biblical scholar specializing in typology. 
            The user is asking about the connection between the Spirit of God hovering over the deep in Genesis 1:2 and the life of Christ, specifically his baptism and walking on water.
            Provide a deep, poetic, and scholarly analysis of these parallels. 
            Focus on the concept of 're-creation' and the authority of the Word over the chaos of the waters.
            User question: ${userMessage}` }]
          }
        ],
        config: {
          systemInstruction: "You are a mystical theologian. Your tone is reverent, scholarly, and poetic. You use biblical typology to connect the Old and New Testaments."
        }
      });

      const assistantMessage = response.text || "The depths are silent for now. Please try again.";
      setMessages(prev => [...prev, { role: 'assistant', content: assistantMessage }]);
    } catch (error) {
      console.error("Gemini Error:", error);
      setMessages(prev => [...prev, { role: 'assistant', content: "A storm has clouded our vision. Please try your inquiry again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center p-4 md:p-8">
      <div className="atmosphere" />
      
      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8 z-10"
      >
        <h1 className="text-4xl md:text-6xl font-light tracking-tighter serif-text mb-2 text-white">
          The Deep & The Spirit
        </h1>
        <p className="text-sm uppercase tracking-[0.3em] text-orange-400 opacity-80">
          Typological Exploration of the Waters
        </p>
      </motion.header>

      {/* Main Content */}
      <main className="w-full max-w-4xl flex-1 flex flex-col gap-6 z-10 overflow-hidden">
        
        {/* Parallels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <ParallelCard 
            icon={<Wind className="w-5 h-5" />}
            title="Genesis 1:2"
            description="The Spirit hovering over the face of the deep."
            delay={0.1}
          />
          <ParallelCard 
            icon={<Droplets className="w-5 h-5" />}
            title="The Baptism"
            description="The Spirit descending like a dove over the Jordan."
            delay={0.2}
          />
          <ParallelCard 
            icon={<Waves className="w-5 h-5" />}
            title="Walking on Water"
            description="The Word manifest as authority over the chaotic sea."
            delay={0.3}
          />
        </div>

        {/* Chat Interface */}
        <div className="flex-1 glass-panel flex flex-col overflow-hidden min-h-[400px]">
          <div 
            ref={scrollRef}
            className="flex-1 p-6 overflow-y-auto space-y-6 gradient-mask custom-scrollbar"
          >
            <AnimatePresence initial={false}>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] p-4 rounded-2xl ${
                    msg.role === 'user' 
                      ? 'bg-orange-500/20 border border-orange-500/30 text-orange-50' 
                      : 'bg-white/5 border border-white/10 text-gray-200'
                  }`}>
                    <div className="flex items-center gap-2 mb-2 opacity-50 text-[10px] uppercase tracking-widest font-bold">
                      {msg.role === 'user' ? <Info className="w-3 h-3" /> : <Sparkles className="w-3 h-3" />}
                      {msg.role}
                    </div>
                    <p className={`leading-relaxed ${msg.role === 'assistant' ? 'serif-text text-lg' : 'text-sm'}`}>
                      {msg.content}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {isLoading && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center gap-3">
                  <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
                  <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse delay-75" />
                  <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse delay-150" />
                  <span className="text-xs italic opacity-50 ml-2">The Spirit is moving...</span>
                </div>
              </motion.div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-white/10 bg-black/20">
            <div className="relative flex items-center">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about the baptismal replay or the hovering Spirit..."
                className="w-full bg-white/5 border border-white/10 rounded-full py-3 px-6 pr-12 focus:outline-none focus:border-orange-500/50 transition-colors text-sm"
              />
              <button
                onClick={handleSend}
                disabled={isLoading}
                className="absolute right-2 p-2 bg-orange-500 hover:bg-orange-600 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <footer className="flex justify-between items-center px-2 py-4 opacity-40 text-[10px] uppercase tracking-[0.2em]">
          <div className="flex items-center gap-2">
            <BookOpen className="w-3 h-3" />
            <span>Biblical Typology Engine</span>
          </div>
          <div>Powered by Gemini AI</div>
        </footer>
      </main>
    </div>
  );
}

function ParallelCard({ icon, title, description, delay }: { icon: React.ReactNode, title: string, description: string, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="glass-panel p-4 flex flex-col gap-2 hover:bg-white/5 transition-colors cursor-default group"
    >
      <div className="text-orange-400 group-hover:scale-110 transition-transform duration-500">
        {icon}
      </div>
      <h3 className="text-xs font-bold uppercase tracking-widest text-white/80">{title}</h3>
      <p className="text-[11px] leading-tight opacity-60">{description}</p>
    </motion.div>
  );
}
