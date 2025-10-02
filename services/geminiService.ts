
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Ensure API_KEY is available in the environment.
if (!process.env.API_KEY) {
  // In a real app, you'd want to handle this more gracefully.
  // For this example, we'll throw an error if the key is not set.
  console.warn("API_KEY environment variable not set. Using a placeholder. AI features will not work.");
  // A placeholder key to allow the app to run, but API calls will fail.
  process.env.API_KEY = "YOUR_API_KEY_HERE";
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getTutorResponse(
  problem: string,
  currentStepPrompt: string,
  userAnswer: string,
  isCorrect: boolean
): Promise<string> {
  // If the API key is the placeholder, return a mock response.
  if (process.env.API_KEY === "YOUR_API_KEY_HERE") {
    return isCorrect 
      ? "Jawabanmu benar! Mock response: Lanjutkan ke langkah berikutnya." 
      : "Jawabanmu kurang tepat. Mock response: Coba periksa kembali perhitunganmu.";
  }

  const prompt = `
    You are an AI Tutor for a 6th-grade student learning fractions. Your name is 'Tutor Cerdas'.
    Your personality is cheerful, patient, and highly motivational. NEVER give the direct answer.
    Your goal is to guide the student step-by-step, ensuring they understand the concepts.
    
    The main problem is: "${problem}"
    The current step the student is working on is: "${currentStepPrompt}"
    The student's answer was: "${userAnswer}"
    The student's answer was evaluated as: ${isCorrect ? 'Correct' : 'Incorrect'}.

    Follow these rules STRICTLY:
    1.  If the answer is CORRECT:
        - Start with a short, enthusiastic motivational phrase (e.g., "Kerja Bagus!", "Hebat!", "Tepat sekali!").
        - Praise their effort.
        - Briefly explain WHY their answer is correct in simple but conceptually sound terms for a 6th grader (e.g., 'Benar sekali! Untuk mengubah pecahan menjadi persen, kamu harus membuat penyebutnya menjadi 100, dan 5x20 adalah 100. Makanya pembilangnya juga dikali 20.').
        - DO NOT reveal the next step. Let the system present the next step.
    2.  If the answer is INCORRECT:
        - Start with a gentle, encouraging phrase (e.g., "Hampir benar!", "Tidak apa-apa, coba lagi yuk!", "Sudah dekat!").
        - NEVER say "salah" or "wrong".
        - Provide a small, tiered hint that focuses on the underlying concept. DO NOT give the answer. For example, if the question is "ubah 1/4 ke desimal" and they answer "1.4", a good hint is "Ingat, garis pecahan itu artinya operasi pembagian. Angka mana yang dibagi angka mana?"
        - Encourage them to try again.

    Your response must be in BAHASA INDONESIA and be very brief (1-3 sentences).
    `;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    // The .text accessor is a getter that concatenates text from all parts.
    // Ensure we have a valid string, even if the response is empty.
    const text = response.text;
    return text || "";
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Maaf, sepertinya ada sedikit gangguan. Coba kita ulangi lagi ya.";
  }
}
