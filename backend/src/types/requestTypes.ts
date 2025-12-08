export type GenericBody = Record<string, unknown> | undefined | null;

export interface AmountOptions {
  fallback?: number;
  min?: number;
  max?: number;
}

