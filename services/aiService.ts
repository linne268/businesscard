// This service mocks the Gemini API interaction.
// In a real implementation, you would use the GoogleGenAI SDK here.

import { IdentityType } from "../types";

export const aiService = {
  /**
   * Optimizes the user's bio/positioning statement using Gemini.
   */
  optimizeBio: async (text: string, identity: IdentityType): Promise<string> => {
    // SIMULATION DELAY
    await new Promise(resolve => setTimeout(resolve, 1500));

    // MOCK RESPONSE LOGIC
    if (!text) return "";

    const prefixes: Record<IdentityType, string> = {
      [IdentityType.FOUNDER]: "致力于打造未来的",
      [IdentityType.SALES]: "赋能合作伙伴实现",
      [IdentityType.EXECUTIVE]: "领导战略举措于"
    };

    // Simulate AI refinement
    return `[AI 润色] ${prefixes[identity]} ${text.replace(/^我/, '')}`;
  },

  /**
   * Generates a background or brand image using Imagen (Mock).
   */
  generateBrandImage: async (keywords: string[]): Promise<string> => {
     // SIMULATION DELAY
     await new Promise(resolve => setTimeout(resolve, 2000));
     
     // Return a placeholder from Unsplash based on keywords logic (simplified here)
     return `https://picsum.photos/800/600?grayscale&blur=2`;
  }
};