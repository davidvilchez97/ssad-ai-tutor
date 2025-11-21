import React, { useState, KeyboardEvent } from 'react';

interface InputAreaProps {
  onSend: (text: string) => void;
  disabled: boolean;
}

export const InputArea: React.FC<InputAreaProps> = ({ onSend, disabled }) => {
  const [text, setText] = useState('');

  const handleSend = () => {
    if (text.trim() && !disabled) {
      onSend(text.trim());
      setText('');
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="bg-white border-t border-gray-200 p-4 sticky bottom-0 pb-8 sm:pb-4">
      <div className="max-w-4xl mx-auto relative">
        <div className="flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2 focus-within:ring-2 focus-within:ring-school-red focus-within:bg-white transition-all border border-transparent focus-within:border-school-red/20">
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Escribe tu duda aquí..."
              className="flex-1 bg-transparent outline-none text-gray-800 placeholder-gray-500 text-base"
              disabled={disabled}
            />
            <button
              onClick={handleSend}
              disabled={disabled || !text.trim()}
              className={`p-2 rounded-full transition-all ${
                text.trim() && !disabled 
                  ? 'bg-school-red text-white hover:bg-red-700 shadow-md' 
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 transform rotate-90">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.126A59.768 59.768 0 0 1 21.485 12 59.77 59.77 0 0 1 3.27 20.876L5.999 12Zm0 0h7.5" />
              </svg>
            </button>
        </div>
        <div className="text-center mt-2">
            <p className="text-[10px] text-gray-400">SSAD AI puede cometer errores. Verifica la información importante.</p>
        </div>
      </div>
    </div>
  );
};