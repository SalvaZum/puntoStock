export const ActionType = {
  ENTRY: "ENTRY",
  SELL: "SELL",
} as const;

export type ActionType = (typeof ActionType)[keyof typeof ActionType];

export type Code = string

export interface Product {
    name: string;
    code: Code;
    price: number;
    stock: number;
    quantity?: number;
    method?: string;
}

export interface Move {
    nameProduct: string,
    codeProduct: Code,
    priceProduct: number,
    actionType: ActionType,
    quantity?: number;
    method?: string;
    date?: string
} 