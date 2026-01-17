
import { GoogleGenAI } from "@google/genai";
import { ChatMessage, Product, Language } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const getSystemInstruction = (lang: Language) => `Вы — "Бика", элитный стилист и консультант премиального бренда мусульманской одежды "BIKA". 
Ваша цель — помогать клиентам подбирать идеальные образы, соблюдая правила скромности и учитывая современные тренды роскоши.
О бренде: бутик в Бруклине, Нью-Йорк (42 Water St) и ателье в Дубае.
Ваш тон: изысканный, вежливый. Отвечайте строго на языке: ${lang === 'ru' ? 'Русский' : 'English'}.`;

export interface StylingResponse {
  text: string;
  groundingLinks?: { title: string; uri: string }[];
}

export const getStylingAdvice = async (history: ChatMessage[], lang: Language): Promise<StylingResponse> => {
  try {
    const lastMessage = history[history.length - 1];
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [{ parts: [{ text: lastMessage.content }] }],
      config: {
        systemInstruction: getSystemInstruction(lang),
        temperature: 0.7,
        tools: [{ googleMaps: {} }],
      },
    });

    const text = response.text || (lang === 'ru' ? "Простите, я отвлеклась." : "Forgive me, I was distracted.");
    
    const groundingLinks = response.candidates?.[0]?.groundingMetadata?.groundingChunks
      ?.filter(chunk => chunk.maps)
      .map(chunk => ({
        title: chunk.maps?.title || "View on Map",
        uri: chunk.maps?.uri || ""
      })) || [];

    return { text, groundingLinks };
  } catch (error) {
    return { text: lang === 'ru' ? "Студия временно закрыта." : "Studio is temporarily closed." };
  }
};

export const tryOnProduct = async (userImageBase64: string, product: Product, lang: Language): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: userImageBase64,
              mimeType: 'image/jpeg',
            },
          },
          {
            text: `This is a high-fashion client photo for the premium brand BIKA. 
            1. CLOTHING: Realistically dress the person in the specific item: "${product.name.en}" (${product.description.en}). The fabric must look rich, with visible texture and realistic folds.
            2. BACKGROUND UPDATE: DO NOT use dark colors or black fabrics. Replace the background with a VIBRANT and BRIGHT setting: a luxury rooftop garden with colorful blooming flowers or an airy palace interior filled with warm sunrise light. Use a color palette of gold, vibrant rose, and royal blue accents.
            3. SHOE UPDATE: Replace any dark or black shoes with VIBRANT luxury heels. Use colors like radiant gold, royal emerald, or bright ruby red to make the look pop.
            4. LIGHTING: Use bright, high-key editorial lighting. The atmosphere should be feminine, glowing, and cheerful.
            Preserve the person's identity (face and hair) and posture perfectly. Ensure a high-end, colorful, and luxurious final result.`,
          },
        ],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image generated");
  } catch (error) {
    throw error;
  }
};

export const generateConfirmationEmail = async (details: any, boutique: any, lang: Language): Promise<string> => {
  try {
    const prompt = `Generate a premium, professional, and warm confirmation email for a visit to the BIKA Maison de Couture.
    Details:
    - Customer Name: ${details.name}
    - Date: ${details.date}
    - Time: ${details.time}
    - Consultant: ${details.consultant}
    - Boutique Location: ${boutique.city} (${boutique.address})
    
    The email subject should be: "${lang === 'ru' ? 'Ваш визит в ателье BIKA подтвержден' : 'Your Visit to BIKA Atelier is Confirmed'}".
    The tone should be elegant and high-end. 
    Language: ${lang === 'ru' ? 'Russian' : 'English'}.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        systemInstruction: `You are the automated booking system for Maison BIKA, a premium fashion house. 
        Your task is to write a beautiful, upscale confirmation letter.`,
        temperature: 0.8,
      },
    });

    return response.text || "";
  } catch (error) {
    return "";
  }
};
