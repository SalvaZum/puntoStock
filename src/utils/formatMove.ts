import { type Product, type Move, ActionType } from "../types";

export function formatMove({ infoProduct, action, date }: { infoProduct: Product; action: ActionType; date: string; }) {
    const move: Move = {
        nameProduct: infoProduct.name,
        codeProduct: infoProduct.code,
        priceProduct: infoProduct.price,
        actionType: action,
        quantity: action === ActionType.ENTRY ? infoProduct.stock : infoProduct.quantity,
        method: infoProduct.method as string,
        date: date,
    };

    return move;
}
