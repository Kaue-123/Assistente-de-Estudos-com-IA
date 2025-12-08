export interface Flashcard {
  question: string;
  answer: string;
}

export interface GeneratedQuestion {
  question: string;
  options?: string[];
  answer?: string;
}

export interface FlashcardsResult {
  flashcards: Flashcard[];
  raw: string;
}

export interface QuestionsResult {
  questions: GeneratedQuestion[];
  raw: string;
}

export type QuestionType = "multipla" | "discursiva" | "mista";

