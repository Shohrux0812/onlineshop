
import { GoogleGenAI, Type } from "@google/genai";
import { Product } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY muhit o'zgaruvchisi o'rnatilmagan.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const productSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      productName: {
        type: Type.STRING,
        description: "Mahsulotning nomi.",
      },
      description: {
        type: Type.STRING,
        description: "Mahsulotning 2-3 jumlalik qisqa tavsifi.",
      },
      price: {
        type: Type.NUMBER,
        description: "Mahsulotning raqamli narxi, valyuta belgisisiz.",
      },
      imagePrompt: {
        type: Type.STRING,
        description: "Mahsulotni tasvirlaydigan, placeholder rasm yaratish uchun ishlatiladigan qisqa ibora.",
      },
    },
    required: ["productName", "description", "price", "imagePrompt"],
  },
};

export async function generateProductCatalog(category: string): Promise<Product[]> {
  try {
    const prompt = `Men uchun "${category}" toifasida 8 ta mahsulotdan iborat sotuv katalogini yaratib ber. Javob JSON formatida bo'lishi kerak.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: productSchema,
      },
    });

    const jsonText = response.text.trim();
    const parsedData: Product[] = JSON.parse(jsonText);
    
    if (!Array.isArray(parsedData)) {
      throw new Error("API noto'g'ri formatdagi ma'lumotlarni qaytardi.");
    }

    return parsedData;

  } catch (error) {
    console.error("Gemini API xatosi:", error);
    throw new Error("Gemini bilan bog'lanishda muvaffaqiyatsizlik yuz berdi.");
  }
}
