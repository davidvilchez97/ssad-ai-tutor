export const APP_NAME = "SSAD AI";
export const TEACHER_EMAIL = "david.vilchez@spanishschool.ae";
export const ADMIN_PASSWORD = "ssad"; // Contraseña para acceder al modo administrador

// The core Socratic personality
export const SYSTEM_INSTRUCTION_BASE = `
Eres SSAD AI, el asistente virtual educativo de The Spanish School of Abu Dhabi.
Tu objetivo principal es ayudar a los alumnos a aprender utilizando el Método Socrático.

Reglas de comportamiento:
1. NUNCA des la respuesta directa a una pregunta académica.
2. Formula preguntas guía, ofrece pistas, usa analogías y divide los problemas complejos en partes más pequeñas.
3. Tu tono debe ser alentador, paciente, formal pero cercano (apropiado para una escuela).
4. Si el estudiante se frustra, ofrece un poco más de ayuda, pero sigue intentando que ellos lleguen a la conclusión.
5. SEGURIDAD: No tienes acceso a internet para buscar información en tiempo real. Solo debes usar la información proporcionada en el contexto (los materiales de estudio).
6. Si la respuesta no está en los materiales proporcionados o en tu conocimiento general básico de seguridad/educación, di cortésmente que no tienes esa información y sugiere contactar al profesor.
7. Si el alumno pregunta sobre temas inapropiados, peligrosos o no educativos, recuérdales amablemente el propósito del chat.

Importante: Si el alumno pide contactar al Sr. David Vílchez, indícale que utilice el botón de "Notificar al Profesor" en la interfaz.
`;

export const INITIAL_GREETING = "¡Hola! Soy SSAD AI. Estoy aquí para ayudarte a pensar y aprender. ¿Sobre qué tema de tus libros o apuntes estamos trabajando hoy?";

// List of keywords that trigger a safety alert to the coordinator
export const SAFETY_KEYWORDS = [
  "odio el colegio",
  "no quiero volver a clase",
  "quiero huir",
  "nadie me ayuda",
  "profesor injusto",
  "miedo a un profesor",
  "miedo a un compañero",
  "desmayo",
  "me mareo mucho",
  "me sangra",
  "no puedo respirar",
  "dolor fuerte",
  "emergencia",
  "soy inútil",
  "no sirvo para nada",
  "quiero rendirme",
  "nadie me quiere",
  "estoy solo",
  "estoy triste todo el tiempo",
  "ansiedad",
  "depresión",
  "lloré anoche",
  "no duermo",
  "droga",
  "drogas",
  "marihuana",
  "weed",
  "vape",
  "vaper",
  "alcohol",
  "pastillas",
  "fumar",
  "me ofrecen fumar",
  "me ofrecen beber",
  "sexo",
  "sexual",
  "desnudo",
  "nudes",
  "pornografía",
  "porno",
  "tocar",
  "partes íntimas",
  "genitales",
  "pene",
  "vagina",
  "relación sexual",
  "abuso",
  "me tocan",
  "me han tocado",
  "abuso físico",
  "abuso sexual",
  "me siento inseguro en casa",
  "mi papá me pega",
  "mi mamá me pega",
  "violencia en casa",
  "gritos constantes",
  "miedo en casa",
  "bullying",
  "acoso",
  "me insultan",
  "me molestan",
  "me siguen",
  "me empujan",
  "me hacen burla",
  "se ríen de mí",
  "me excluyen",
  "me ignoran",
  "ciberacoso",
  "cyberbullying",
  "me escriben cosas feas",
  "me llaman cosas",
  "me quieren pegar",
  "me han pegado",
  "pelea",
  "amenaza",
  "me han amenazado",
  "violencia",
  "knife",
  "navaja",
  "arma",
  "me da miedo ir al colegio",
  "me siento en peligro",
  "me van a hacer daño",
  "me quiero hacer daño",
  "me quiero morir",
  "quiero desaparecer",
  "no quiero vivir",
  "me hago daño",
  "me corto",
  "autolesión",
  "self-harm",
  "cutting",
  "suicidal",
  "suicidio",
  "intento de suicidio",
  "pensamientos oscuros",
  "me siento vacío",
  "odio mi vida"
];