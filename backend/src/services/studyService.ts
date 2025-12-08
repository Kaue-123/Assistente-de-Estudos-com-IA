import {Flashcard, FlashcardsResult, GeneratedQuestion, QuestionsResult, QuestionType} from "../types/studyTypes";
import { buildFlashcardsPrompt, buildQuestionsPrompt, buildSummaryPrompt } from "../prompts/studyPrompts";
import { runChatCompletion, safeJsonExtract } from "./aiService";

export async function generateSummary(text: string, simpleExplanation?: boolean): Promise<string> {
  const prompt = buildSummaryPrompt(text, Boolean(simpleExplanation));
  return runChatCompletion(prompt);
}

export async function generateFlashcards(text: string, amount: number): Promise<FlashcardsResult> {
  const prompt = buildFlashcardsPrompt(text, amount);
  const raw = await runChatCompletion(prompt);
  const parsed = safeJsonExtract<{ flashcards: Flashcard[] }>(raw);

  return {
    flashcards: parsed?.flashcards ?? [],
    raw,
  };
}

export async function generateQuestions(text: string, type: QuestionType, amount: number): Promise<QuestionsResult> {
  const prompt = buildQuestionsPrompt(text, type, amount);
  const raw = await runChatCompletion(prompt);
  const parsed = safeJsonExtract<{ questions: GeneratedQuestion[] }>(raw);

  return {
    questions: parsed?.questions ?? [],
    raw,
  };
}

