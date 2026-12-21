export type Code = string

export interface Product {
    name: string;
    code: Code;
    price: number;
    stock: number;
    quantity?: number;
}

export type ActionTypeMove = 'ENTRY' | 'SELL'

export interface Move {
    nameProduct: string,
    codeProduct: string,
    actionType: ActionTypeMove,
    quantity?: number;
    date?: number
} 