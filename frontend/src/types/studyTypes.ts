export type Flashcard = {
    question: string;
    answer: string;
  };
  
  export type GeneratedQuestion = {
    question: string;
    options?: string[];
    answer?: string;
  };