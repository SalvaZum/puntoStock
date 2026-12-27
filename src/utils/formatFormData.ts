import type { Product } from "../types";

export function formatFormData({ newForm }: { newForm: FormData; }) {
    const product: Product = {
        name: String(newForm.get('name')).trim(),
        code: newForm.get('code') ? String(newForm.get('code')).trim() : String(Math.floor(Math.random() * 10_000_000_000_000)).padStart(13, "0"),
        price: Number(newForm.get('price')),
        stock: Number(newForm.get('stock')),
        quantity: Number(newForm.get('quantity')),
        method: newForm.get('method') as string
    };

    return product;
}
