import React, { useState, useEffect } from 'react';
import { TEACHER_EMAIL } from '../constants';

interface EmailModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EmailModal: React.FC<EmailModalProps> = ({ isOpen, onClose }) => {
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [reason, setReason] = useState('');

  useEffect(() => {
    if (isOpen) {
      setSent(false);
      setReason('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSend = () => {
    setIsSending(true);
    
    // Simulate network request
    setTimeout(() => {
      console.log(`[SIMULATION] Email sent to ${TEACHER_EMAIL}`);
      console.log(`[SIMULATION] Reason: ${reason}`);
      
      setIsSending(false);
      setSent(true);
      
      // Auto close after success
      setTimeout(() => {
        onClose();
      }, 2000);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] p-4 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6">
        {!sent ? (
          <>
            <div className="mb-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center text-school-yellow mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-gray-900">Contactar al Coordinador</h2>
              <p className="text-sm text-gray-500 mt-1">
                Se enviará una notificación a <strong>{TEACHER_EMAIL}</strong>.
              </p>
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Motivo de la consulta</label>
              <textarea 
                className="w-full border border-gray-300 rounded-md p-2 h-24 resize-none focus:ring-2 focus:ring-school-yellow outline-none"
                placeholder="Explica brevemente qué necesitas..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            </div>

            <div className="flex gap-3 justify-end">
              <button 
                onClick={onClose}
                disabled={isSending}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-md"
              >
                Cancelar
              </button>
              <button 
                onClick={handleSend}
                disabled={isSending || !reason.trim()}
                className="px-4 py-2 bg-school-dark text-white rounded-md hover:bg-gray-800 disabled:opacity-50 flex items-center gap-2"
              >
                {isSending ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Enviando...
                  </>
                ) : (
                  'Enviar Aviso'
                )}
              </button>
            </div>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900">¡Mensaje enviado!</h3>
            <p className="text-gray-500 mt-2">El Sr. David Vílchez ha sido notificado.</p>
          </div>
        )}
      </div>
    </div>
  );
};