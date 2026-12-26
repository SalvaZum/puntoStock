export const ActionType = {
  ENTRY: "ENTRY",
  SELL: "SELL",
  DELETE: "DELETE",
} as const;

export const moveLabels = {
  [ActionType.ENTRY]: "Entrada",
  [ActionType.SELL]: "Venta",
  [ActionType.DELETE]: "Eliminado",
};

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