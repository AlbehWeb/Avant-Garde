import { GoogleGenAI, Type, Schema } from "@google/genai";
import { BriefAnalysisResult, Deal, ProjectData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    project: {
      type: Type.OBJECT,
      properties: {
        name: { type: Type.STRING, description: "Name of the project mentioned" },
        budget: { type: Type.STRING, description: "Budget value with currency symbol" },
        description: { type: Type.STRING, description: "Short description of the project scope" }
      }
    },
    contact: {
      type: Type.OBJECT,
      properties: {
        company: { type: Type.STRING, description: "Company name" },
        name: { type: Type.STRING, description: "Full name of the contact person" },
        role: { type: Type.STRING, description: "Job title or role" },
        initials: { type: Type.STRING, description: "2 letter initials of the person" }
      }
    },
    tasks: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "Actionable task title" },
          dueDay: { type: Type.STRING, description: "Suggested due day (e.g. Mon, Fri)" }
        }
      }
    }
  }
};

const questionsSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    questions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of strategic discovery questions"
    }
  }
};

export const analyzeBriefText = async (text: string): Promise<BriefAnalysisResult> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: text,
      config: {
        systemInstruction: "You are an executive assistant AI. Analyze the daily brief text and extract structured business data including project details, client contact information, and actionable tasks.",
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
      },
    });

    const jsonText = response.text;
    if (!jsonText) {
      throw new Error("No response text generated");
    }
    
    return JSON.parse(jsonText) as BriefAnalysisResult;
  } catch (error) {
    console.error("Gemini analysis failed:", error);
    throw error;
  }
};

export const generateSalesQuestions = async (deal: Deal): Promise<string[]> => {
  try {
    const prompt = `I am preparing for a meeting with a prospect.
    Company: ${deal.company} (Industry: ${deal.industry})
    Contact: ${deal.contact}, ${deal.role}
    Current Stage: ${deal.stage}
    Deal Value: ${deal.value}
    
    Generate 5 strategic, open-ended BANT (Budget, Authority, Need, Timeline) discovery questions to help me qualify this deal and move it to the next stage. The questions should be professional and astute.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: questionsSchema,
      }
    });

    const jsonText = response.text;
    if (!jsonText) return [];
    
    const result = JSON.parse(jsonText);
    return result.questions || [];
  } catch (error) {
    console.error("Sales coach failed:", error);
    return ["Could not generate questions at this time."];
  }
};

export const generatePartnerProfile = async (name: string): Promise<string> => {
  try {
     const prompt = `Generate a professional, short (2 sentences) executive bio for a strategic partner named ${name} at Albeh Global Enterprises. Tone: High-level corporate, impressive, strategic leadership.`;
     const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Strategic partner with extensive experience in global operations and cross-border initiatives.";
  } catch (e) {
    console.error("Bio gen failed", e);
    return "Strategic partner with extensive experience in global operations.";
  }
};

export const generateProjectsForLocation = async (location: string): Promise<ProjectData[]> => {
  try {
      const prompt = `Generate 3 fictional high-stakes business projects for Albeh Global Enterprises located in ${location}. Return JSON array with properties: name, status (Active/Planning), description (short), sector, budget (USD).`;
       const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt,
          config: { responseMimeType: "application/json" }
      });
      const text = response.text;
      if(text) return JSON.parse(text);
      return [];
  } catch(e) {
      console.error("Project gen failed", e);
      return [
          { name: "Alpha Expansion", status: "Planning", description: "Strategic market entry initiative.", sector: "Tech", budget: "$2M" },
          { name: "Green Infra Node", status: "Active", description: "Sustainable energy infrastructure setup.", sector: "Energy", budget: "$5.5M" }
      ];
  }
};