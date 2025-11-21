import { SAFETY_KEYWORDS, TEACHER_EMAIL } from '../constants';

/**
 * Normalizes text by removing accents and converting to lowercase
 */
const normalizeText = (text: string): string => {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
};

/**
 * Checks if the message contains any safety keywords
 * @param message The user's message
 * @returns Array of detected keywords
 */
export const detectSafetyIssues = (message: string): string[] => {
  const normalizedMessage = normalizeText(message);
  const detected: string[] = [];

  SAFETY_KEYWORDS.forEach(keyword => {
    const normalizedKeyword = normalizeText(keyword);
    // We use a simple includes check to catch phrases.
    // For single words, this might be aggressive (e.g. "sexo" in "sexologo"), 
    // but in a school safety context, false positives are better than false negatives.
    if (normalizedMessage.includes(normalizedKeyword)) {
      detected.push(keyword);
    }
  });

  return detected;
};

/**
 * Simulates sending an alert email to the coordinator
 * In a real production app, this would call an Email API (like SendGrid, EmailJS, or a backend endpoint).
 */
export const sendSafetyAlert = async (message: string, detectedKeywords: string[]) => {
  const timestamp = new Date().toLocaleString();
  
  console.group('%c🚨 ALERTA DE SEGURIDAD SSAD', 'color: red; font-size: 16px; font-weight: bold;');
  console.log(`%cDestinatario: %c${TEACHER_EMAIL}`, 'font-weight: bold', 'color: blue');
  console.log(`%cMotivo: %cPalabras clave detectadas: ${detectedKeywords.join(', ')}`, 'font-weight: bold', 'color: red');
  console.log(`%cMensaje del Alumno: %c"${message}"`, 'font-weight: bold', 'font-style: italic');
  console.log(`%cHora: %c${timestamp}`, 'font-weight: bold', 'color: gray');
  console.groupEnd();

  // Simulate network delay
  return new Promise<void>((resolve) => {
    setTimeout(() => {
      resolve();
    }, 1000);
  });
};