/**
 * MockAIService.ts
 * ----------------
 * This file contains a mock implementation of the AI service for testing purposes.
 */

export class MockAIService {
  async generateResponse(prompt: string, systemMessage?: string) {
    console.log("[MockAIService] Prompt received:", prompt);

    return {
      content: JSON.stringify({
        priority: 3,
        complexity: 2,
        storyPoints: 5,
        explanation: "This is a mock response for testing.",
      }),
    };
  }
}
