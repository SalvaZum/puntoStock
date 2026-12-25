import type { Product } from "../types";

export function formatFormData({ newForm }: { newForm: FormData; }) {
    console.log(newForm.get('method') as string)
    const product: Product = {
        name: String(newForm.get('name')).trim(),
        code: newForm.get('code') ? String(newForm.get('code')).trim() : String(Math.floor(Math.random() * 1_000_000_000)).padStart(9, "0"),
        price: Number(newForm.get('price')),
        stock: Number(newForm.get('stock')),
        quantity: Number(newForm.get('quantity')),
        method: newForm.get('method') as string
    };

    return product;
}
