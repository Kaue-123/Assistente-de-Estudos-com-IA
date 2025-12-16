export interface SummaryBody extends Record<string, unknown> {
  text?: string;
  simpleExplanation?: boolean | string | number;
}

export interface FlashcardsBody extends Record<string, unknown> {
  text?: string;
  amount?: number | string;
}

export interface QuestionsBody extends FlashcardsBody {
  type?: string;
}

