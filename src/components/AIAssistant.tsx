import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, ChevronUp, Bot, Sparkles, Building, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

const QUICK_PROMPTS = [
  "What are the school fees?",
  "Tell me about child safety",
  "Where is the school located?",
  "What meals are provided?",
  "Are there sibling discounts?"
];

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: "Hello! Webale nyo! I am your AI Admissions Assistant for Mild Care Parents School Munyonyo. 🌸 How can I help you today? Ask me about our Nursery, Pre-Primary, or Primary programs, sibling discounts, meals, transport vans, or school tours!"
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg = textToSend.trim();
    setInputMessage('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      // Build conversation history format
      const historyToSend = messages.slice(1).map(m => ({
        role: m.role,
        content: m.content
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg, history: historyToSend })
      });

      const data = await res.json();
      if (data.success) {
        setMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
      } else {
        setMessages(prev => [
          ...prev,
          { 
            role: 'assistant', 
            content: "I am having trouble accessing my database right now, but our registrar Arthur Ssemwogerere is available to direct you! We are located near Speke Resort Munyonyo. Please dial +256 701 445588 or click 'Schedule a Tour'!" 
          }
        ]);
      }
    } catch (e) {
      setMessages(prev => [
        ...prev,
        { 
          role: 'assistant', 
          content: "Oops! We encountered a brief connection drop. Please double check your internet settings, or speak to our Director Florence directly at +256 701 445588." 
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            title="Ask AI Assistant"
            className="flex items-center gap-2 bg-[#2C5F8D] hover:bg-[#1E4264] text-white p-4 rounded-full shadow-2xl transition-all duration-300 group cursor-pointer"
          >
            <Bot className="w-6 h-6 animate-pulse" />
            <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-out text-sm font-medium whitespace-nowrap">
              Chat with AI Admissions
            </span>
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-orange-500"></span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="bg-white rounded-3xl shadow-2xl w-[90vw] sm:w-[420px] h-[600px] flex flex-col overflow-hidden border border-slate-100"
          >
            {/* Header */}
            <div className="bg-[#2C5F8D] text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-white/10 p-2 rounded-xl">
                  <Bot className="w-6 h-6 text-orange-400" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-sm tracking-tight flex items-center gap-1.5">
                    Mild Care Assistant <Sparkles className="w-3.5 h-3.5 text-orange-400 fill-orange-400" />
                  </h3>
                  <p className="text-xs text-blue-100">Admissions & Tours Desk</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* School Quick Contacts Header Section */}
            <div className="bg-amber-50 px-4 py-2 text-[11px] text-[#2C5F8D] flex items-center justify-between border-b border-amber-100 font-medium">
              <span className="flex items-center gap-1"><Building className="w-3 h-3 text-orange-500" /> Munyonyo, near Speke Resort</span>
              <span className="flex items-center gap-1"><PhoneCall className="w-3 h-3 text-orange-500" /> +256 701 445588</span>
            </div>

            {/* Chat Body */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50"
            >
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-3.5 text-sm leading-relaxed ${
                      m.role === 'user'
                        ? 'bg-[#2C5F8D] text-white rounded-tr-none'
                        : 'bg-white text-slate-700 shadow-sm border border-slate-100 rounded-tl-none'
                    }`}
                  >
                    {m.content.split('\n').map((line, lIdx) => (
                      <p key={lIdx} className={line.trim() ? "mb-1.5 last:mb-0" : "h-2"}>
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white rounded-2xl rounded-tl-none p-4 text-sm text-slate-400 shadow-sm border border-slate-100 flex items-center gap-1.5">
                    <span className="animate-bounce">●</span>
                    <span className="animate-bounce delay-100">●</span>
                    <span className="animate-bounce delay-200">●</span>
                    <span className="text-xs text-slate-400 ml-1">Formulating response...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Suggestions */}
            <div className="p-2.5 bg-white border-t border-slate-100 overflow-x-auto whitespace-nowrap flex gap-1.5 scrollbar-thin">
              {QUICK_PROMPTS.map((prompt, pIdx) => (
                <button
                  key={pIdx}
                  onClick={() => handleSendMessage(prompt)}
                  disabled={isLoading}
                  className="bg-slate-100 hover:bg-[#2C5F8D]/10 hover:text-[#2C5F8D] text-slate-600 text-xs py-1.5 px-3 rounded-full border border-slate-200/50 transition-colors inline-block cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputMessage);
              }}
              className="p-3 bg-white border-t border-slate-100 flex gap-2 items-center"
            >
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask registration, fees, map directions..."
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#2C5F8D] focus:ring-1 focus:ring-[#2C5F8D] transition-all"
              />
              <button
                type="submit"
                disabled={!inputMessage.trim() || isLoading}
                className="bg-[#2C5F8D] hover:bg-[#1E4264] text-white p-2.5 rounded-xl disabled:bg-slate-200 disabled:text-slate-400 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
