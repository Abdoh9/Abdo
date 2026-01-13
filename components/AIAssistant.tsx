import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Sparkles, Loader2 } from 'lucide-react';
import { getGeminiChatResponse } from '../services/geminiService';
import { ChatMessage } from '../types';
import { useUI } from '../contexts/UIContext';

const AIAssistant: React.FC = () => {
  const { isAIOpen, setIsAIOpen } = useUI();
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'مرحباً بك في "الأشراف". أنا مستشارك التقني الذكي، كيف يمكنني مساعدتك اليوم في اختيار لابتوبك الجديد؟' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isAIOpen) {
      scrollToBottom();
    }
  }, [messages, isAIOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      // Convert UI messages to history format for the service
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const response = await getGeminiChatResponse(userMsg, history);
      
      setMessages(prev => [...prev, { 
        role: 'model', 
        text: response || 'عذراً، حدث خطأ غير متوقع.' 
      }]);
    } catch (error) {
      setMessages(prev => [...prev, { 
        role: 'model', 
        text: 'عذراً، أواجه مشكلة في الاتصال حالياً. يرجى المحاولة لاحقاً.',
        isError: true
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <>
      {/* Floating Button */}
      <button 
        onClick={() => setIsAIOpen(true)}
        className={`fixed bottom-6 left-6 z-[70] bg-royal-900 dark:bg-gold-500 text-white dark:text-royal-900 p-4 rounded-full shadow-2xl hover:bg-royal-800 dark:hover:bg-gold-400 transition-all duration-300 hover:scale-110 ${isAIOpen ? 'hidden' : 'flex'} items-center gap-2`}
      >
        <Sparkles size={24} className="text-gold-400 dark:text-royal-900" />
        <span className="font-bold hidden md:block">مستشارك التقني</span>
      </button>

      {/* Chat Window */}
      {isAIOpen && (
        <div className="fixed bottom-6 left-6 z-[80] w-[90vw] md:w-96 bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-800 flex flex-col max-h-[600px] animate-in slide-in-from-bottom duration-300">
          
          {/* Header */}
          <div className="bg-royal-900 dark:bg-gray-800 p-4 rounded-t-2xl flex justify-between items-center text-white cursor-pointer" onClick={() => setIsAIOpen(false)}>
            <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
              <div className="bg-white/10 p-2 rounded-full">
                <Sparkles size={18} className="text-gold-400" />
              </div>
              <div>
                <h3 className="font-bold text-sm">مستشار الأشراف الذكي</h3>
                <p className="text-xs text-gray-300">مدعوم بالذكاء الاصطناعي</p>
              </div>
            </div>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setIsAIOpen(false);
              }} 
              className="hover:bg-white/10 p-2 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-950 h-80">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'}`}>
                <div 
                  className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-royal-900 dark:bg-gold-500 text-white dark:text-royal-900 rounded-br-none' 
                      : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-100 rounded-bl-none shadow-sm'
                  } ${msg.isError ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border-red-200 dark:border-red-900' : ''}`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-end">
                <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-3 rounded-2xl rounded-bl-none shadow-sm flex items-center gap-2">
                  <Loader2 size={16} className="animate-spin text-royal-900 dark:text-gold-400" />
                  <span className="text-xs text-gray-500 dark:text-gray-400">جاري الكتابة...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t dark:border-gray-800 bg-white dark:bg-gray-900 rounded-b-2xl">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="اسألني عن أفضل لابتوب لك..."
                className="flex-1 bg-gray-100 dark:bg-gray-800 border-0 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-royal-900 dark:focus:ring-gold-500 outline-none dark:text-white"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="bg-gold-500 hover:bg-gold-600 text-royal-900 p-2 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={20} className="rtl:rotate-180" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIAssistant;