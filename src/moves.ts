// src/types/moves.ts
export const ActionType = {
  ENTRY: "ENTRY",
  SELL: "SELL",
} as const;

export type ActionType = (typeof ActionType)[keyof typeof ActionType];