import React, { useEffect, useRef } from 'react';
import { Message, Sender } from '../types';
import ReactMarkdown from 'react-markdown';

interface MessageListProps {
  messages: Message[];
  isTyping: boolean;
}

export const MessageList: React.FC<MessageListProps> = ({ messages, isTyping }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-gray-50">
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={`flex w-full ${msg.sender === Sender.User ? 'justify-end' : 'justify-start'}`}
        >
          <div
            className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-5 py-3 shadow-sm ${
              msg.sender === Sender.User
                ? 'bg-school-red text-white rounded-br-none'
                : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none'
            }`}
          >
            <div className={`prose ${msg.sender === Sender.User ? 'prose-invert' : 'prose-slate'} max-w-none text-sm sm:text-base`}>
              <ReactMarkdown>{msg.text}</ReactMarkdown>
            </div>
            <div className={`text-[10px] mt-1 ${msg.sender === Sender.User ? 'text-red-100' : 'text-gray-400'}`}>
              {msg.sender === Sender.Bot ? 'SSAD AI' : 'Tú'} • {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        </div>
      ))}

      {isTyping && (
        <div className="flex justify-start w-full">
          <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-none px-4 py-3 shadow-sm flex items-center space-x-1 h-12">
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  );
};