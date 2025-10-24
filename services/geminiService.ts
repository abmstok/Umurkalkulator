
import { GoogleGenAI } from "@google/genai";

const getMonthName = (month: number): string => {
    const monthNames = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    return monthNames[month - 1];
};

export const getFunFactForDate = async (month: number, day: number): Promise<string> => {
    // This is a placeholder for the API key.
    // In a real-world scenario, this should be handled by environment variables.
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      return "Kunci API tidak dikonfigurasi. Fitur fakta menarik tidak tersedia.";
    }

    try {
        const ai = new GoogleGenAI({ apiKey });
        
        const monthName = getMonthName(month);
        const prompt = `Berikan aku satu fakta sejarah yang unik dan mengejutkan, atau pencapaian manusia yang luar biasa, yang terjadi pada tanggal ${day} ${monthName}. Buatlah dalam satu atau dua kalimat yang menarik dan dalam Bahasa Indonesia. Hindari peristiwa yang terlalu umum atau menyedihkan.`;
        
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt,
        });

        return response.text;

    } catch (error) {
        console.error("Error fetching fun fact from Gemini API:", error);
        throw new Error("Could not fetch fun fact.");
    }
};
