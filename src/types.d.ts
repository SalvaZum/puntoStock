import { ActionType } from "./moves";

export type Code = string

export interface Product {
    name: string;
    code: Code;
    price: number;
    stock: number;
    quantity?: number;
}

export interface Move {
    nameProduct: string,
    codeProduct: Code,
    priceProduct: number,
    actionType: ActionType,
    quantity?: number;
    date?: string
} 