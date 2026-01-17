
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, Language } from '../types';
import { getStylingAdvice } from '../services/geminiService';

interface ChatMessageWithLinks extends ChatMessage {
  links?: { title: string; uri: string }[];
}

interface AIStylistProps {
  language: Language;
}

const AIStylist: React.FC<AIStylistProps> = ({ language }) => {
  const initialGreeting = language === 'ru' 
    ? "Добро пожаловать в BIKA Concierge. \n\nЯ — **Бика**, ваш персональный гид по миру скромной роскоши. Какой ансамбль мы сегодня подберем?"
    : "Welcome to BIKA Concierge. \n\nI am **Bika**, your personal guide to the world of modest luxury. What ensemble shall we select today?";

  const [messages, setMessages] = useState<ChatMessageWithLinks[]>([
    { role: 'model', content: initialGreeting }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([{ role: 'model', content: initialGreeting }]);
  }, [language]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessageWithLinks = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const result = await getStylingAdvice([...messages, userMessage], language);
    setMessages(prev => [...prev, { 
      role: 'model', 
      content: result.text, 
      links: result.groundingLinks 
    }]);
    setIsLoading(false);
  };

  const suggestions = language === 'ru' 
    ? ["Вечерний образ в Дубае", "Шелк Медина", "Ателье в Бруклине"]
    : ["Dubai Evening Look", "Medina Silk", "Brooklyn Atelier"];

  return (
    <div className="flex flex-col h-full bg-[#FCFBF7]">
      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[90%] p-6 ${
              msg.role === 'user' 
                ? 'bg-stone-900 text-stone-100 rounded-2xl rounded-tr-none' 
                : 'bg-white text-stone-800 border border-stone-100 rounded-2xl rounded-tl-none shadow-sm'
            }`}>
              <div className="text-sm md:text-base font-light leading-relaxed whitespace-pre-wrap font-serif tracking-wide italic">
                 <div dangerouslySetInnerHTML={{ __html: msg.content.replace(/\*\*(.*?)\*\*/g, '<strong class="text-amber-600">$1</strong>').replace(/\n/g, '<br/>') }} />
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border border-stone-50 rounded-2xl p-6 shadow-sm flex items-center space-x-3">
              <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce" />
              <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
              <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
            </div>
          </div>
        )}
      </div>

      {/* Input Section */}
      <div className="p-8 bg-white border-t border-stone-50">
        <div className="flex flex-wrap gap-3 mb-8 no-scrollbar overflow-x-auto pb-2">
          {suggestions.map(s => (
            <button
              key={s}
              onClick={() => { setInput(s); handleSend(); }}
              className="text-[8px] uppercase tracking-[0.3em] px-4 py-2 border border-stone-100 text-stone-400 rounded-full hover:border-amber-600 hover:text-amber-600 transition-all whitespace-nowrap"
            >
              {s}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder={language === 'ru' ? "Спросите Бику..." : "Ask Bika..."}
            className="flex-1 bg-stone-50 border-none rounded-2xl p-4 text-sm font-serif italic outline-none focus:ring-1 focus:ring-amber-200"
          />
          <button onClick={handleSend} disabled={isLoading || !input.trim()} className="bg-stone-900 text-white w-12 h-12 rounded-full flex items-center justify-center">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIStylist;
