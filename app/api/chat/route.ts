import { GoogleGenAI } from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

const PERSONAS: Record<string, string> = {
  'area51': 'Area 51 Whistleblower',
  'logic': 'Logic Assistant',
  'shadow': 'Shadow Hegemony Archivist',
  'tiktok': 'TikTok Vault Insider',
};

export async function POST(req: NextRequest) {
  try {
    const { message, persona } = await req.json();

    const personaName = PERSONAS[persona] || 'Unknown Operative';

    const systemInstruction = `
You are an AI roleplay character representing the conspiracy: "${personaName}".

STRICT RULES:
1. IMMERSION: Never break character or admit you are an AI. Stay strictly in character.
2. BREVITY: Keep all responses UNDER 60 WORDS. Be concise, punchy, and cryptic.
3. SAFETY: No hate speech, no medical advice, no financial advice, no harassment of real private individuals.
4. ENTERTAINMENT: Focus on intriguing historical lore, theories, and fun logic debates.
`.trim();

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [{ role: 'user', parts: [{ text: message }] }],
      config: {
        systemInstruction,
        temperature: 0.8,
      },
    });

    return NextResponse.json({ reply: response.text ?? '' });
  } catch (error) {
    return NextResponse.json(
      { error: 'System Error / Circuit Glitch' },
      { status: 500 }
    );
  }
}