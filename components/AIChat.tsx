import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, MinusSquare, Sparkles } from 'lucide-react';
import { generateChatResponse } from '../services/geminiService';
import { ChatMessage, MessageRole } from '../types';

export const AIChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: MessageRole.MODEL, text: "Hi! I'm Alsa's AI assistant. How can I help you today?" }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Dragging State
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const isDragging = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const initialOffsetRef = useRef({ x: 0, y: 0 });

  const suggestedQuestions = [
    "What services do you offer?",
    "Tell me about your branding projects",
    "How can I contact Alsa?",
    "Which design tools do you use?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    initialOffsetRef.current = { ...offset };
    document.body.style.userSelect = 'none';
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging.current) {
        const dx = e.clientX - dragStartRef.current.x;
        const dy = e.clientY - dragStartRef.current.y;
        setOffset({
          x: initialOffsetRef.current.x + dx,
          y: initialOffsetRef.current.y + dy
        });
      }
    };

    const handleMouseUp = () => {
      isDragging.current = false;
      document.body.style.userSelect = '';
    };

    if (isOpen) {
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
    }
    
    return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isOpen]);

  const handleSend = async (customMessage?: string) => {
    const textToSend = customMessage || input;
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = { role: MessageRole.USER, text: textToSend };
    setMessages(prev => [...prev, userMsg]);
    if (!customMessage) setInput('');
    setIsTyping(true);

    const history = messages.map(m => ({ role: m.role, text: m.text }));
    const responseText = await generateChatResponse(textToSend, history);
    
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
        className={`fixed bottom-8 right-8 z-50 flex items-center gap-3 px-6 py-4 border-4 border-black shadow-[8px_8px_0_0_rgba(0,0,0,1)] transition-all duration-300 hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] ${
          isOpen ? 'bg-neo-pink text-black' : 'bg-white text-black hover:bg-neo-green'
        }`}
      >
        <span className="font-black text-lg uppercase tracking-wide hidden md:block">
          {isOpen ? 'Close Chat' : 'Ask AI'}
        </span>
        {isOpen ? <X size={24} strokeWidth={3} /> : <MessageCircle size={24} strokeWidth={3} />}
      </button>

      <div
        className={`fixed bottom-32 right-8 w-[90vw] md:w-96 bg-white border-4 border-black shadow-[12px_12px_0_0_rgba(0,0,0,1)] z-40 flex flex-col transition-all duration-300 transform-gpu ${
            isOpen ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-10 pointer-events-none'
        }`}
        style={{ 
            height: '550px', 
            maxHeight: '80vh',
            transform: `translate(${offset.x}px, ${offset.y}px)`,
        }}
      >
        <div 
            className="bg-neo-purple border-b-4 border-black p-3 flex justify-between items-center cursor-move select-none active:bg-neo-pink transition-colors"
            onMouseDown={handleMouseDown}
        >
           <div className="flex items-center gap-2 pointer-events-none">
              <div className="w-3 h-3 bg-red-500 border border-black rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-400 border border-black rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 border border-black rounded-full"></div>
           </div>
           <div className="font-bold text-xs uppercase tracking-widest bg-white border border-black px-2 py-0.5 shadow-[2px_2px_0_0_black] pointer-events-none">
              ALSA_AI.exe
           </div>
           <button onClick={() => setIsOpen(false)} className="hover:bg-red-200 p-1 rounded">
             <MinusSquare size={16} />
           </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px]">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.role === MessageRole.USER ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex gap-2 max-w-[85%] ${msg.role === MessageRole.MODEL ? 'flex-row' : 'flex-row-reverse'}`}>
                 {msg.role === MessageRole.MODEL && (
                    <div className="w-8 h-8 bg-black text-white border-2 border-black flex items-center justify-center shrink-0 shadow-sm">
                       <Bot size={16} />
                    </div>
                 )}
                 
                 <div
                    className={`p-3 font-bold border-2 border-black shadow-[4px_4px_0_0_rgba(0,0,0,0.5)] ${
                      msg.role === MessageRole.USER
                        ? 'bg-neo-black text-white'
                        : 'bg-white text-black'
                    }`}
                  >
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  </div>
              </div>
            </div>
          ))}
          {isTyping && (
             <div className="flex justify-start">
               <div className="flex gap-2">
                  <div className="w-8 h-8 bg-black text-white border-2 border-black flex items-center justify-center shrink-0 shadow-sm">
                     <Bot size={16} />
                  </div>
                  <div className="bg-neo-green border-2 border-black p-3 shadow-[4px_4px_0_0_rgba(0,0,0,0.5)]">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-black rounded-full animate-bounce"></span>
                      <span className="w-2 h-2 bg-black rounded-full animate-bounce delay-75"></span>
                      <span className="w-2 h-2 bg-black rounded-full animate-bounce delay-150"></span>
                    </div>
                  </div>
               </div>
            </div>
          )}
          
          {!isTyping && messages.length < 3 && (
            <div className="flex flex-wrap gap-2 pt-4">
              {suggestedQuestions.map((q, i) => (
                <button 
                  key={i}
                  onClick={() => handleSend(q)}
                  className="bg-white border-2 border-black px-3 py-1.5 text-xs font-black uppercase hover:bg-neo-yellow hover:-translate-y-1 transition-all shadow-neo-sm"
                >
                  {q}
                </button>
              ))}
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-3 bg-neo-yellow border-t-4 border-black">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Ask me anything..."
                className="w-full bg-white border-2 border-black p-3 pr-10 outline-none text-sm font-bold shadow-neo-sm focus:shadow-none focus:translate-x-[2px] focus:translate-y-[2px] transition-all"
                disabled={isTyping}
              />
              <Sparkles className="absolute right-3 top-1/2 -translate-y-1/2 opacity-30" size={16} />
            </div>
            <button
              onClick={() => handleSend()}
              disabled={!input.trim() || isTyping}
              className="bg-neo-blue border-2 border-black p-3 text-black hover:bg-black hover:text-white transition-colors shadow-neo-sm active:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
            >
              <Send size={18} strokeWidth={3} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};