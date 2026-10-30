import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiSend, FiFileText, FiSmile, FiCamera, FiPhone, FiVideo, FiPaperclip } from 'react-icons/fi';

const INITIAL_MESSAGES = [
  { id: 1, sender: 'carpenter', text: "Hello! I received your custom dimensions request. Have you selected the wood polish type yet?", time: "10:15 AM" },
  { id: 2, sender: 'user', text: "Hi David! Yes, I want a semi-gloss walnut polish layer. Can you share the blueprint file?", time: "10:18 AM" },
  { id: 3, sender: 'carpenter', file: "dining_table_cad_v2.pdf", fileSize: "4.2 MB", time: "10:20 AM" }
];

export default function RealTimeChat() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;

    const newMsg = {
      id: Date.now(),
      sender: 'user',
      text: input,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newMsg]);
    setInput('');
    setIsTyping(true);

    // Mock replies
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        sender: 'carpenter',
        text: "Understood. I will update the material list cost spreadsheet and send it over soon. Let me know if you need to schedule a measurement call.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 1500);
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-solid border-slate-200 dark:border-slate-700 shadow-sm font-sans w-full max-w-xl mx-auto h-[480px] flex flex-col overflow-hidden my-6">
      
      {/* Active Carpenter Header */}
      <div className="bg-slate-50 dark:bg-slate-900 border-b border-solid border-slate-250 dark:border-slate-700 p-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-amber-800/20 border border-solid border-amber-800 flex items-center justify-center font-bold text-xs text-amber-500 relative">
            DB
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-green-400 border border-solid border-white" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-800 dark:text-white leading-tight">David Brown</h4>
            <span className="text-[10px] text-slate-550 dark:text-slate-400">Master Cabinetry Specialist</span>
          </div>
        </div>

        {/* Video & Voice icons */}
        <div className="flex gap-2">
          <button 
            onClick={() => alert("Initiating voice call consultation...")}
            className="p-2 hover:bg-slate-200 dark:hover:bg-slate-750 text-slate-500 rounded-lg bg-transparent border-none cursor-pointer flex items-center"
          >
            <FiPhone size={14} />
          </button>
          <button 
            onClick={() => alert("Initiating video consultation booking room...")}
            className="p-2 hover:bg-slate-200 dark:hover:bg-slate-750 text-slate-500 rounded-lg bg-transparent border-none cursor-pointer flex items-center"
          >
            <FiVideo size={14} />
          </button>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 bg-slate-100/50 dark:bg-slate-900/40 space-y-4 scrollbar-thin">
        {messages.map(m => {
          const isUser = m.sender === 'user';
          return (
            <div key={m.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 shadow-sm text-xs ${
                isUser 
                  ? 'bg-amber-800 text-white rounded-tr-none' 
                  : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-solid border-slate-100 dark:border-slate-700 rounded-tl-none'
              }`}>
                {/* Standard Text Message */}
                {m.text && <p className="leading-relaxed">{m.text}</p>}

                {/* File Attachment Message */}
                {m.file && (
                  <div className="flex items-center gap-3 py-1.5 px-0.5 select-none">
                    <div className="w-10 h-10 rounded-lg bg-rose-50 dark:bg-rose-950/20 text-rose-500 flex items-center justify-center flex-shrink-0">
                      <FiFileText size={20} />
                    </div>
                    <div>
                      <h5 className="font-bold text-[11px] leading-tight text-slate-800 dark:text-slate-100">{m.file}</h5>
                      <span className="text-[9px] text-slate-500 block mt-0.5">{m.fileSize} &bull; PDF Blueprint</span>
                    </div>
                  </div>
                )}

                <span className="text-[9px] block text-right mt-1.5 opacity-60">
                  {m.time}
                </span>
              </div>
            </div>
          );
        })}

        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white dark:bg-slate-800 border border-solid border-slate-150 dark:border-slate-700 rounded-2xl rounded-tl-none px-4 py-2.5 shadow-sm flex items-center gap-1">
              <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input controls */}
      <div className="p-3 bg-slate-50 dark:bg-slate-900 border-t border-solid border-slate-200 dark:border-slate-700 flex items-center gap-2">
        <button className="p-2 hover:bg-slate-200 dark:hover:bg-slate-750 text-slate-500 rounded-lg bg-transparent border-none cursor-pointer flex items-center"><FiPaperclip size={14} /></button>
        <button className="p-2 hover:bg-slate-200 dark:hover:bg-slate-750 text-slate-500 rounded-lg bg-transparent border-none cursor-pointer flex items-center"><FiSmile size={14} /></button>
        
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
          placeholder="Type message to carpenter..."
          className="flex-1 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-solid border-slate-200 dark:border-slate-700 outline-none rounded-xl px-3.5 py-2.5 text-xs"
        />

        <button
          onClick={handleSend}
          className="bg-amber-800 hover:bg-amber-700 text-white rounded-xl p-2.5 border-none shadow cursor-pointer transition-colors flex items-center justify-center"
        >
          <FiSend size={15} />
        </button>
      </div>

    </div>
  );
}
