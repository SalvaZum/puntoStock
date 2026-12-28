import type { Product } from "../types";

export function useProductsAnalitycs({ products }:{ products: Product[] }){

    const productsWithLowStock = products.filter(product => product.stock <= 5).length
    const productsTotalMoney = products.reduce((total, product) => (
        total + (product.price * product.stock)
    ), 0)

    return { productsTotal: products.length, productsWithLowStock, productsTotalMoney}
}