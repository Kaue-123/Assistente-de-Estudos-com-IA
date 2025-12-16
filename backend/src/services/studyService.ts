import { Flashcard, FlashcardsResult, QuestionType, QuestionsResult, GeneratedQuestion } from "../types/studyTypes";
import { buildFlashcardsPrompt, buildQuestionsPrompt, buildSummaryPrompt } from "../prompts/studyPrompts";
import { AiService } from "./aiService";


export class StudyService {
  constructor(private readonly aiService: AiService) {}

  async generateSummary(text: string, simpleExplanation?: boolean): Promise<string> {
    const prompt = buildSummaryPrompt(text, Boolean(simpleExplanation));
    return this.aiService.runChatCompletion(prompt);
  }

  async generateFlashcards(text: string, amount: number): Promise<FlashcardsResult> {
    const prompt = buildFlashcardsPrompt(text, amount);
    const raw = await this.aiService.runChatCompletion(prompt);
    const parsed = await this.aiService.safeJsonExtract<{ flashcards: Flashcard[] }>(raw);

    return {
      flashcards: parsed?.flashcards ?? [],
      raw,
    };
  }

  async generateQuestions(
    text: string,
    type: QuestionType,
    amount: number
  ): Promise<QuestionsResult> {
    const prompt = buildQuestionsPrompt(text, type, amount);
    const raw = await this.aiService.runChatCompletion(prompt);
    const parsed = await this.aiService.safeJsonExtract<{ questions: GeneratedQuestion[] }>(raw);

    return {
      questions: parsed?.questions ?? [],
      raw,
    };
  }
}

