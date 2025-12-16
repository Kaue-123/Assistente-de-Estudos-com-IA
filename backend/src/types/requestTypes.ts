export type GenericBody = Record<string, unknown> | undefined | null;

export interface AmountOptions {
  defaultValue?: number;
  min?: number;
  max?: number;
}

