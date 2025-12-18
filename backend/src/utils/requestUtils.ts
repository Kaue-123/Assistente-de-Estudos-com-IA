import { QuestionType } from "../types/studyTypes";

export function extractTextField(body: any): string | undefined {
  if (typeof body?.text === "string" && body.text.trim().length > 0) {
    return body.text.trim();
  }
  return undefined;
}


export function sanitizeAmount(value: any): number {
  const num = Number(value);
  if (isNaN(num) || num < 1) return 5;
  if (num > 20) return 20;
  return num;
}

export function normalizeQuestionType(value: any): QuestionType {
  if (value === "multipla" || value === "discursiva" || value === "mista") {
    return value;
  }
  return "mista";
}

