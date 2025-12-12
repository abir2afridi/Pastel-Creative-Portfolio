import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot } from 'lucide-react';
import { generateChatResponse } from '../services/geminiService';
import { ChatMessage, MessageRole } from '../types';

export const AIChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: MessageRole.MODEL, text: "Hi! I'm Alsa's AI assistant. Ask me anything!" }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = { role: MessageRole.USER, text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const history = messages.map(m => ({ role: m.role, text: m.text }));
    const responseText = await generateChatResponse(input, history);
    
    setIsTyping(false);
    setMessages(prev => [...prev, { role: MessageRole.MODEL, text: responseText }]);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 p-4 border-4 border-black shadow-neo transition-all duration-300 ${
          isOpen ? 'bg-red-400 rotate-90 text-white' : 'bg-neo-yellow hover:bg-white text-black'
        }`}
        aria-label="Toggle AI Chat"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      <div
        className={`fixed bottom-24 right-6 w-80 md:w-96 bg-white border-4 border-black shadow-neo-lg z-40 transform transition-all duration-300 origin-bottom-right flex flex-col ${
          isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'
        }`}
        style={{ height: '500px', maxHeight: '80vh' }}
      >
        {/* Header */}
        <div className="bg-neo-blue border-b-4 border-black p-4 flex items-center gap-3">
          <div className="bg-white border-2 border-black p-1.5 rounded-full">
            <Bot size={20} className="text-black" />
          </div>
          <div>
            <h3 className="font-black text-black uppercase">Ask AI Assistant</h3>
            <p className="text-xs font-bold text-gray-700">Powered by Gemini</p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.role === MessageRole.USER ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] p-3 text-sm font-medium border-2 border-black shadow-neo-sm ${
                  msg.role === MessageRole.USER
                    ? 'bg-neo-black text-white'
                    : 'bg-neo-green text-black'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {isTyping && (
             <div className="flex justify-start">
              <div className="bg-neo-green border-2 border-black p-3 shadow-neo-sm">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-black rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-black rounded-full animate-bounce delay-75"></span>
                  <span className="w-2 h-2 bg-black rounded-full animate-bounce delay-150"></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-3 bg-neo-yellow border-t-4 border-black">
          <div className="flex items-center gap-2 bg-white px-2 py-2 border-2 border-black shadow-sm">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Type a message..."
              className="flex-1 bg-transparent outline-none text-sm text-black font-medium placeholder-gray-500"
              disabled={isTyping}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="text-black hover:bg-black hover:text-white p-2 transition-colors border border-transparent hover:border-black rounded-sm"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};