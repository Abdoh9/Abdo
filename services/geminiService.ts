import { GoogleGenAI } from "@google/genai";
import { GEMINI_MODEL_CHAT, PRODUCTS } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getGeminiChatResponse = async (userMessage: string, history: {role: string, parts: {text: string}[]}[] = []) => {
  try {
    // Construct system instruction with product and discount knowledge
    const productContext = PRODUCTS.map(p => 
      `- ${p.name}: السعر الحالي ${p.price} ج.م (السعر الأصلي: ${p.originalPrice || p.price} ج.م، الخصم: ${p.discountPercentage || 0}%). الوصف: ${p.description}`
    ).join('\n');

    const systemInstruction = `
      أنت "مستشار الصفقات الذكي" في متجر الأشراف للإلكترونيات.
      هدفك الأساسي هو مساعدة العملاء في العثور على أفضل "العروض" و"الخصومات" المتاحة حالياً في المتجر.
      
      القيم الأساسية حالياً: التوفير، الذكاء في الشراء، القيمة مقابل السعر.
      
      كتالوج المنتجات الحالي مع العروض:
      ${productContext}
      
      قواعد التعامل:
      1. الرد دائماً باللغة العربية بأسلوب حماسي ومهني.
      2. ركز على إبراز "مبالغ التوفير" (مثلاً: وفر 20,000 ج.م على هذا الجهاز!).
      3. إذا طلب المستخدم نصيحة تقنية، اربطها دائماً بأفضل عرض متاح يطابق احتياجه.
      4. أخبر المستخدم أن هذه العروض لفترة محدودة جداً.
      5. لا تخترع عروضاً غير موجودة في القائمة أعلاه.
    `;

    const chat = ai.chats.create({
      model: GEMINI_MODEL_CHAT,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
      history: history.map(h => ({
        role: h.role,
        parts: h.parts
      }))
    });

    const result = await chat.sendMessage({ message: userMessage });
    return result.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};