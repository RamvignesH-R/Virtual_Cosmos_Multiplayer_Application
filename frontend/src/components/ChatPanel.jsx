import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, Send } from 'lucide-react';

export default function ChatPanel({ socket, roomId, partnerName }) {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    const handleReceiveMessage = (msg) => {
      setMessages((prev) => [...prev, msg]);
    };
    socket.on('receive_chat_message', handleReceiveMessage);
    return () => socket.off('receive_chat_message', handleReceiveMessage);
  }, [socket]);

  useEffect(() => {
    if (scrollContainerRef.current) {
       // Natively force the container to snap to its maximum bottom scroll height 
       // without accidentally hijacking the browser's global display layout!
       scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
        const payload = { roomId, text: inputValue.trim(), sender: socket.id };
        socket.emit('send_chat_message', payload);
        setInputValue('');
    }
    // Automatically drop focus lock back to the game canvas immediately after sending!
    // This allows players to instantly walk away using WASD without hitting Esc!
    document.activeElement?.blur();
  };

  return (
    <div className="absolute right-8 bottom-8 w-[400px] h-[550px] bg-white border border-gray-200 rounded-[2rem] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.25)] flex flex-col overflow-hidden">
      
      {/* Header */}
      <div className="bg-blue-600 p-6 flex flex-col shadow-sm z-10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <MessageSquare className="text-white w-5 h-5" />
          </div>
          <div>
            <h3 className="font-black text-white text-lg tracking-wide truncate">{partnerName}</h3>
            <p className="text-blue-200 text-xs font-bold tracking-widest mt-0.5 uppercase">Secure Link Established • Hit ESC to walk</p>
          </div>
        </div>
      </div>

      {/* Messages Window */}
      <div ref={scrollContainerRef} className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50/80 backdrop-blur-md">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-3">
            <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center">
               <MessageSquare className="w-8 h-8 text-gray-300" />
            </div>
            <p className="text-sm font-bold opacity-50 uppercase tracking-widest text-center mt-4 text-gray-500">Proximity Link Online<br/>Transmit Message</p>
          </div>
        ) : (
          messages.map((msg, idx) => {
            const isMe = msg.sender === socket.id;
            return (
              <div key={idx} className={`flex ${isMe ? 'justify-end' : 'justify-start'} transform transition-all`}>
                <div 
                  className={`max-w-[85%] rounded-2xl px-5 py-3.5 text-[15px] shadow-sm font-medium leading-relaxed break-words ${
                    isMe 
                      ? 'bg-blue-600 text-white rounded-tr-sm' 
                      : 'bg-white text-gray-800 border-2 border-gray-100 rounded-tl-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Pristine Input Field */}
      <form onSubmit={sendMessage} className="p-6 bg-white border-t border-gray-100 flex items-center gap-3 z-10">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => {
             // Seamless game transition UX: Let users drop focus to walk away!
             if (e.key === 'Escape') {
                 e.target.blur();
             } else if (e.key === 'Enter' && !inputValue.trim()) {
                 e.preventDefault();
                 e.target.blur();
             }
          }}
          className="flex-1 bg-gray-100 text-gray-800 px-5 py-4 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:bg-white border-2 border-gray-100 transition-all font-medium placeholder:text-gray-400"
          placeholder="Transmit a message..."
        />
        <button 
          type="submit"
          disabled={!inputValue.trim()}
          className="p-4 rounded-xl bg-blue-600 text-white hover:bg-blue-500 shadow-xl shadow-blue-500/30 disabled:opacity-50 disabled:shadow-none transition-all active:scale-95"
        >
          <Send className="w-5 h-5 ml-1" />
        </button>
      </form>
    </div>
  );
}
