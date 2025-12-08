export interface SummaryBody extends Record<string, unknown> {
  text?: string;
  texto?: string;
  simpleExplanation?: boolean | string | number;
  explicacaoSimples?: boolean | string | number;
}

export interface FlashcardsBody extends Record<string, unknown> {
  text?: string;
  texto?: string;
  amount?: number | string;
  quantidade?: number | string;
}

export interface QuestionsBody extends FlashcardsBody {
  type?: string;
  tipo?: string;
}

