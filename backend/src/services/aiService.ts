import OpenAI from "openai";
import { ChatPrompt } from "../types/aiTypes";

export class AiService {
  constructor(
    private readonly openaiClient: OpenAI,
    private readonly model: string
  ) {}

  async runChatCompletion({ systemPrompt, userPrompt }: ChatPrompt): Promise<string> {
    const completion = await this.openaiClient.chat.completions.create({
      model: this.model,
      temperature: 0.2,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
    });
    return completion.choices[0]?.message?.content?.trim() ?? "";
  }

  safeJsonExtract<T>(payload: string): T | null {
    const start = payload.indexOf("{");
    const end = payload.lastIndexOf("}");
    if (start >= 0 && end >= start) {
      try {
        return JSON.parse(payload.slice(start, end + 1)) as T;
      } catch {
        return null;
      }
    }
    return null;
  }
}

