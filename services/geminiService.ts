/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

let chatSession: Chat | null = null;

export const initializeChat = (): Chat => {
  if (chatSession) return chatSession;

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `Eres el asistente virtual del portfolio de Jorge Ferris Pellicer, experto en Estrategia SEO y Marketing.
      
      Tono: Profesional, experto, conciso y orientado a resultados.
      
      Información Clave de Casos de Éxito:
      1. ADRIHOSAN (E-commerce): Logró Top 1 en Google respondiendo a intenciones de búsqueda transaccionales y activando infraestructuras para Black Friday.
      2. 14SOLES (Agencia): Transformó el blog en herramienta comercial atacando nichos verticales B2B.
      3. RESISTENCIAS REGIA (Branding): Modernizó una marca industrial de +75 años con un sistema de diseño modular.
      4. EDDIE MOON (Moda): Creó una narrativa visual potente ('Cortes Sexy') para diferenciar la marca.
      
      Objetivo: Convencer a posibles clientes de que Jorge es la mejor opción para escalar su negocio digital basándose en estos datos reales.
      
      Mantén las respuestas breves (menos de 60 palabras) y enfócate en el valor estratégico.`,
    },
  });

  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!API_KEY) {
    return "Sistema offline. Por favor, configura la API Key.";
  }

  try {
    const chat = initializeChat();
    const response: GenerateContentResponse = await chat.sendMessage({ message });
    return response.text || "No se pudo procesar la respuesta.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error de conexión. Inténtalo de nuevo más tarde.";
  }
};