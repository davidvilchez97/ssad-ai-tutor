import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { MessageList } from './components/MessageList';
import { InputArea } from './components/InputArea';
import { MaterialsModal } from './components/MaterialsModal';
import { EmailModal } from './components/EmailModal';
import { LoginModal } from './components/LoginModal';
import { Message, Sender, StudyMaterial } from './types';
import { INITIAL_GREETING } from './constants';
import { initializeChat, sendMessageToGemini } from './services/geminiService';
import { detectSafetyIssues, sendSafetyAlert } from './services/safetyService';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init',
      text: INITIAL_GREETING,
      sender: Sender.Bot,
      timestamp: new Date(),
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  
  // UI States
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isMaterialsOpen, setIsMaterialsOpen] = useState(false);
  const [isEmailOpen, setIsEmailOpen] = useState(false);
  
  const [materials, setMaterials] = useState<StudyMaterial[]>([]);
  
  // Initialize chat on mount
  useEffect(() => {
    initializeChat([]);
  }, []);

  const handleSendMessage = async (text: string) => {
    const userMsg: Message = {
      id: Date.now().toString(),
      text,
      sender: Sender.User,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    // --- SAFETY CHECK START ---
    // Only monitor students (not admins)
    if (!isAdmin) {
      const detectedIssues = detectSafetyIssues(text);
      if (detectedIssues.length > 0) {
        // Send silent alert in background
        sendSafetyAlert(text, detectedIssues).catch(err => console.error("Failed to send safety alert", err));
      }
    }
    // --- SAFETY CHECK END ---

    try {
      const responseText = await sendMessageToGemini(text);
      
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        sender: Sender.Bot,
        timestamp: new Date(),
      };
      
      setMessages((prev) => [...prev, botMsg]);
    } catch (error) {
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: "Tuve un problema de conexión. Por favor, intenta de nuevo.",
        sender: Sender.Bot,
        timestamp: new Date(),
        isError: true,
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddMaterial = (material: StudyMaterial) => {
    const newMaterials = [...materials, material];
    setMaterials(newMaterials);
    initializeChat(newMaterials);
  };

  const handleRemoveMaterial = (id: string) => {
    const newMaterials = materials.filter(m => m.id !== id);
    setMaterials(newMaterials);
    initializeChat(newMaterials);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <Header 
        isAdmin={isAdmin}
        onOpenSettings={() => setIsMaterialsOpen(true)} 
        onReport={() => setIsEmailOpen(true)}
        onLoginClick={() => setIsLoginOpen(true)}
        onLogoutClick={() => setIsAdmin(false)}
      />
      
      <main className="flex-1 flex flex-col max-w-4xl mx-auto w-full bg-white shadow-lg sm:my-4 sm:rounded-xl overflow-hidden border-x border-gray-200">
        <MessageList messages={messages} isTyping={isLoading} />
        <InputArea onSend={handleSendMessage} disabled={isLoading} />
      </main>

      {/* Admin Modals */}
      <MaterialsModal 
        isOpen={isMaterialsOpen && isAdmin}
        onClose={() => setIsMaterialsOpen(false)}
        materials={materials}
        onAddMaterial={handleAddMaterial}
        onRemoveMaterial={handleRemoveMaterial}
      />

      <LoginModal 
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={() => setIsAdmin(true)}
      />

      {/* Public Modals */}
      <EmailModal 
        isOpen={isEmailOpen}
        onClose={() => setIsEmailOpen(false)}
      />
    </div>
  );
};

export default App;