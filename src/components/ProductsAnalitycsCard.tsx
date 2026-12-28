import { useProductsAnalitycs } from "../hooks/useProductAnalitycs.tsx";
import type { Product } from "../types.ts";

export function ProductsAnalitycsCard({ products }:{ products: Product[] }){
    const { productsTotal, productsWithLowStock, productsTotalMoney } = useProductsAnalitycs({ products })
 
    return (
        <section className="hidden md:grid grid-cols-1 md:grid-cols-3 my-3 gap-5">
            <div className="flex flex-col p-5 bg-white rounded-2xl hover:-translate-y-3 transition-transform duration-300">
                <div className="flex items-center gap-2 mb-1">
                    <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                    <p className="font-mono text-slate-600">Productos totales</p>
                </div>
                <p className="text-xl font-bold tracking-widest tabular-nums"> {productsTotal} <span className="text-xs font-light">productos</span></p>
            </div>
            <div className="flex flex-col p-5 bg-white rounded-2xl hover:-translate-y-3 transition-transform duration-300">
                <div className="flex items-center gap-2 mb-1">
                    <div className="w-3 h-3 bg-red-600 rounded-full"></div>
                    <p className="font-mono text-slate-600">Stock bajo</p>
                </div>
                <p className="text-xl font-bold tracking-widest tabular-nums"> {productsWithLowStock} <span className="text-xs font-light">productos</span></p>
            </div>
            <div className="flex flex-col p-5 bg-white rounded-2xl hover:-translate-y-3 transition-transform duration-300">
                <div className="flex items-center gap-2 mb-1">
                    <div className="w-3 h-3 bg-indigo-600 rounded-full"></div>
                    <p className="font-mono text-slate-600">Valor del stock</p>
                </div>
                <p className="text-xl font-bold tracking-widest tabular-nums"> ${productsTotalMoney} <span className="text-xs font-light">productos</span></p>
            </div>
        </section>
    )
}
