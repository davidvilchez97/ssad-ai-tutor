import { GoogleGenAI, Chat, Part } from "@google/genai";
import { SYSTEM_INSTRUCTION_BASE } from '../constants';
import { StudyMaterial } from '../types';

let chatSession: Chat | null = null;
let genAI: GoogleGenAI | null = null;

const getAiInstance = () => {
  if (!genAI) {
    genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return genAI;
};

export const initializeChat = async (materials: StudyMaterial[]) => {
  const ai = getAiInstance();

  // Construct the system instruction as a list of parts (Content)
  // This allows us to mix text instructions with PDF data (inlineData)
  const systemInstructionParts: Part[] = [];

  // 1. Base System Instruction
  systemInstructionParts.push({ text: SYSTEM_INSTRUCTION_BASE });

  // 2. Append Materials
  if (materials.length > 0) {
    systemInstructionParts.push({ text: "\n\n--- MATERIAL DE ESTUDIO PROPORCIONADO ---\nUsa la siguiente información EXCLUSIVAMENTE para responder dudas académicas. Si la respuesta no está aquí, indícalo.\n" });
    
    materials.forEach((mat, index) => {
      systemInstructionParts.push({ text: `\n--- Documento ${index + 1}: ${mat.name} ---\n` });
      
      if (mat.type === 'pdf' && mat.data) {
        // Add PDF as inline data
        systemInstructionParts.push({ 
          inlineData: { 
            mimeType: mat.mimeType, 
            data: mat.data 
          } 
        });
      } else {
        // Add Text content
        systemInstructionParts.push({ text: mat.content });
      }
    });
    
    systemInstructionParts.push({ text: "\n--- FIN DE MATERIALES ---\n" });
  }

  try {
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        // The SDK accepts a Content object or string for systemInstruction. 
        // We pass a Content-like object structure { parts: ... }
        systemInstruction: { parts: systemInstructionParts },
        temperature: 0.5, // Lower temperature for more grounded responses based on materials
      },
    });
    chatSession = chat;
    return true;
  } catch (error) {
    console.error("Error initializing chat:", error);
    return false;
  }
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!chatSession) {
    throw new Error("Chat session not initialized");
  }

  try {
    const result = await chatSession.sendMessage({
      message: message
    });
    return result.text || "Lo siento, no pude generar una respuesta.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
