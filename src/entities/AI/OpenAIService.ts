/**
 * OpenAIService.ts
 * ----------------
 * This file contains the implementation of the OpenAI service for generating AI responses.
 */

import OpenAI from "openai";
import { AIResponse, AIMessage } from "./interfaces";
import { AI_CONTENT, AI_MODEL, AI_ROLE } from "../../constants/ai_service/AImodel";
import { AI_ERRORS } from "../../constants/error_messages/AIerrors";

export class OpenAIService {
  private openai: OpenAI;

  constructor(apiKey: string) {
    this.openai = new OpenAI({ apiKey });
  }

  async generateResponse(
    prompt: string,
    context: string = "",
    model: string = AI_MODEL.GPT_4
  ): Promise<AIResponse> {
    const messages: AIMessage[] = [
      {
        role: AI_ROLE.SYSTEM,
        content:
          AI_CONTENT.PROFESSIONAL_ASSISTANT +
          context,
      },
      { role: AI_ROLE.USER, content: prompt },
    ];

    const response = await this.openai.chat.completions.create({
      model,
      messages,
      temperature: 0.7,
      max_tokens: 2000,
    });

    const content = response.choices[0].message.content;

    if (!content) {
      throw new Error(AI_ERRORS.EMPTY_RESPONSE);
    }

    return {
      content: content,
      usage: response.usage,
    };
  }
}
