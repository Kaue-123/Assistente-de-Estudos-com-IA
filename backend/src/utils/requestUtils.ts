import { QuestionType } from "../types/studyTypes";
import { AmountOptions, GenericBody } from "../types/requestTypes";

export function extractTextField(body: GenericBody): string | undefined {
  if (!body || typeof body !== "object") {
    return undefined;
  }

  const data = body as Record<string, unknown>;
  const candidate = data.text;

  if (typeof candidate !== "string") {
    return undefined;
  }

  const trimmed = candidate.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

export function coerceBoolean(value: unknown, defaultValue = false): boolean {
  if (typeof value === "boolean") {
    return value;
  }

  if (typeof value === "string") {
    const normalized = value.trim().toLowerCase();
    if (["true", "1", "sim", "yes"].includes(normalized)) {
      return true;
    }
    if (["false", "0", "não", "nao", "no"].includes(normalized)) {
      return false;
    }
  }

  if (typeof value === "number") {
    return value !== 0;
  }

  return defaultValue;
}

export function sanitizeAmount(value: unknown,{ defaultValue = 5, min = 1, max = 20 }: AmountOptions = {} ): number {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) {
    return defaultValue;
  }
  return Math.min(Math.max(numeric, min), max);
}

export function normalizeQuestionType(value: unknown): QuestionType {
  if (
    value === "multipla" ||
    value === "discursiva" ||
    value === "mista"
  ) {
    return value;
  }
  return "mista";
}

