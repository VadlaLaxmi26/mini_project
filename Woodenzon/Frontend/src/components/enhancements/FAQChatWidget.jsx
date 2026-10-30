import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMessageSquare, FiX, FiSend, FiCpu } from 'react-icons/fi';

const PRESET_FAQS = [
  { q: "What wood is best for dining tables?", a: "Teak and Oak are premium selections. Teak offers exceptional natural oils making it moisture and rot-resistant, while Oak provides a gorgeous prominent grain and scratch resistance." },
  { q: "How do I maintain custom wood pieces?", a: "Avoid direct sunlight and dry heat sources. Dust with a microfiber cloth weekly, and wipe spills immediately. Apply specialized beeswax once a year to preserve shine." },
  { q: "What are the standard delivery times?", a: "Standard catalog items ship in 5-8 days. Bespoke designs and interior carpentry take 10-21 days depending on cutting details and polish curing requirements." },
  { q: "Is there a service warranty?", a: "Yes! All bookings made on Woodenzon include a 30-day service quality assurance warranty covering joints, alignment, and polishing touch-ups." }
];

export default function FAQChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: "Hello! I am Woodenzon's AI Carpentry Assistant. Ask me anything about woods, maintenance, scheduling, or customization details!", time: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (textToSend) => {
    if (!textToSend.trim()) return;

    const userMessage = { sender: 'user', text: textToSend, time: new Date() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      let replyText = "That's an interesting question! For custom carpentry projects, we recommend discussing material details directly with your matched carpenter or uploading sketches in the chat interface.";
      
      const query = textToSend.toLowerCase();
      if (query.includes('dining') || query.includes('table') || query.includes('wood type')) {
        replyText = PRESET_FAQS[0].a;
      } else if (query.includes('maintain') || query.includes('care') || query.includes('polish') || query.includes('clean')) {
        replyText = PRESET_FAQS[1].a;
      } else if (query.includes('delivery') || query.includes('time') || query.includes('long') || query.includes('days')) {
        replyText = PRESET_FAQS[2].a;
      } else if (query.includes('warranty') || query.includes('guarantee') || query.includes('refund')) {
        replyText = PRESET_FAQS[3].a;
      } else if (query.includes('book') || query.includes('hire') || query.includes('find')) {
        replyText = "To book a professional, navigate to 'Find Carpenter', select a profile, open the Calendar Booking drawer, choose a suitable date, and click 'Book Slot'!";
      }

      setMessages(prev => [...prev, { sender: 'bot', text: replyText, time: new Date() }]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[999] font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 30 }}
            className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-solid border-slate-200 dark:border-slate-700 w-80 sm:w-96 h-[480px] flex flex-col mb-4 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-amber-800 to-amber-700 p-4 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                  <FiCpu className="text-white" size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-sm leading-tight">Woodenzon FAQ Bot</h4>
                  <span className="text-[10px] text-amber-100 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse inline-block" /> Online | AI Helper
                  </span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-amber-100 bg-transparent border-none cursor-pointer p-1"
              >
                <FiX size={18} />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-900 scrollbar-thin">
              {messages.map((m, idx) => (
                <div key={idx} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-xs shadow-sm ${
                    m.sender === 'user'
                      ? 'bg-amber-800 text-white rounded-tr-none'
                      : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-solid border-slate-100 dark:border-slate-750 rounded-tl-none'
                  }`}>
                    <p className="leading-relaxed whitespace-pre-line">{m.text}</p>
                    <span className="text-[9px] block text-right mt-1 opacity-60">
                      {m.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white dark:bg-slate-800 text-slate-450 border border-solid border-slate-100 dark:border-slate-700 rounded-2xl rounded-tl-none px-4 py-3 shadow-sm flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Prompts */}
            <div className="px-4 py-2 bg-slate-100 dark:bg-slate-900 border-t border-b border-solid border-slate-200 dark:border-slate-800 flex gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-none">
              {PRESET_FAQS.map((faq, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(faq.q)}
                  className="px-2.5 py-1 bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-[10px] text-slate-600 dark:text-slate-350 border border-solid border-slate-200 dark:border-slate-700 rounded-full cursor-pointer transition-colors shadow-xs"
                >
                  {faq.q}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <div className="p-3 bg-white dark:bg-slate-800 flex items-center gap-2 border-t border-solid border-slate-200 dark:border-slate-700">
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend(input)}
                placeholder="Ask a carpentry question..."
                className="flex-1 bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-100 border-none outline-none rounded-xl px-3.5 py-2.5 text-xs font-medium"
              />
              <button
                onClick={() => handleSend(input)}
                className="bg-amber-800 hover:bg-amber-700 text-white rounded-xl p-2.5 border-none shadow cursor-pointer transition-colors flex items-center justify-center"
              >
                <FiSend size={15} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-gradient-to-r from-amber-800 to-amber-700 hover:from-amber-750 hover:to-amber-650 text-white rounded-full flex items-center justify-center shadow-xl border-none cursor-pointer"
      >
        {isOpen ? <FiX size={24} /> : <FiMessageSquare size={24} />}
      </motion.button>
    </div>
  );
}
