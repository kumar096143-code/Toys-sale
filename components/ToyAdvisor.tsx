
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { getToyAdvisorResponse } from '../services/geminiService';

const ToyAdvisor: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hi! I'm Toby! 🧸 Need help finding the perfect toy?" }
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

    const userMsg: ChatMessage = { role: 'user', text: input };
    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    setInput('');
    setIsLoading(true);

    const botResponse = await getToyAdvisorResponse(newHistory);
    setMessages([...newHistory, { role: 'model', text: botResponse }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <div className="bg-white w-80 md:w-96 h-[500px] rounded-3xl shadow-2xl border-4 border-orange-400 flex flex-col overflow-hidden animate-in slide-in-from-bottom-5">
          {/* Header */}
          <div className="bg-orange-400 p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🧸</span>
              <span className="font-bold text-lg">Toby the Advisor</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-orange-500 p-1 rounded-full transition-colors">
              <i className="fa-solid fa-times w-6 h-6 flex items-center justify-center"></i>
            </button>
          </div>

          {/* Chat area */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-orange-50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl shadow-sm text-sm ${
                  m.role === 'user' ? 'bg-orange-500 text-white rounded-tr-none' : 'bg-white text-slate-800 rounded-tl-none border border-orange-200'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-3 rounded-2xl border border-orange-200 rounded-tl-none animate-pulse">
                  Toby is thinking... 🍭
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-3 bg-white border-t border-orange-100 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask me for a toy gift idea..."
              className="flex-1 border-2 border-orange-200 rounded-full px-4 py-2 focus:outline-none focus:border-orange-400 text-sm"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading}
              className="bg-orange-400 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors disabled:opacity-50"
            >
              <i className="fa-solid fa-paper-plane"></i>
            </button>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-orange-400 text-white w-16 h-16 rounded-full shadow-lg hover:scale-110 transition-transform flex items-center justify-center border-4 border-white"
        >
          <span className="text-3xl">🧸</span>
        </button>
      )}
    </div>
  );
};

export default ToyAdvisor;
