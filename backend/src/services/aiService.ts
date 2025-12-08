import { defaultModel, openaiClient } from "../config/openai";
import { ChatPrompt } from "../types/aiTypes";

export async function runChatCompletion({systemPrompt, userPrompt}: ChatPrompt): Promise<string> {
  const completion = await openaiClient.chat.completions.create({
    model: defaultModel,
    temperature: 0.2,
    messages: [{ role: "system", content: systemPrompt }, { role: "user", content: userPrompt }],
  });

  const content = completion.choices[0]?.message?.content?.trim();
  if (!content) {
    throw new Error("Não foi possível obter uma resposta do modelo de linguagem.");
  }

  return content;
}

export function safeJsonExtract<T>(payload: string): T | null {
  try {
    return JSON.parse(payload) as T;
  } catch {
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

