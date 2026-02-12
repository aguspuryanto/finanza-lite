
import { GoogleGenAI, Type } from "@google/genai";
import { FinancialData, AIInsight, ReportType } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getFinancialInsights = async (data: FinancialData, reportType: ReportType): Promise<AIInsight> => {
  const prompt = `
    Analisis data keuangan berikut untuk laporan ${reportType}. 
    Berikan ringkasan eksekutif, rekomendasi perbaikan, dan tingkat risiko.
    
    Data Keuangan (dalam IDR):
    - Pendapatan: ${data.revenue}
    - Beban Operasional Total: ${Object.values(data.expenses).reduce((a, b) => a + b, 0)}
    - Aset Lancar (Kas + Piutang + Persediaan): ${data.assets.cash + data.assets.receivables + data.assets.inventory}
    - Total Liabilitas: ${Object.values(data.liabilities).reduce((a, b) => a + b, 0)}
    - Laba Bersih Estimasi: ${data.revenue - (data.cogs.directMaterials + data.cogs.directLabor + data.cogs.factoryOverhead) - Object.values(data.expenses).reduce((a, b) => a + b, 0)}

    Format output harus JSON.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING, description: "Ringkasan analisis keuangan singkat." },
            recommendations: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "Daftar rekomendasi strategis."
            },
            riskLevel: { 
              type: Type.STRING, 
              description: "Level risiko: Low, Medium, High" 
            }
          },
          required: ["summary", "recommendations", "riskLevel"]
        },
      },
    });

    const result = JSON.parse(response.text || "{}");
    return result as AIInsight;
  } catch (error) {
    console.error("AI Insights Error:", error);
    return {
      summary: "Gagal memuat analisis AI. Silakan coba lagi.",
      recommendations: ["Periksa koneksi internet Anda."],
      riskLevel: "Medium"
    };
  }
};
