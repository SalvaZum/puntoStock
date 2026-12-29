import type { Product } from "../types";

export function SellProductForm({ input, filterProducts, productsToSell, addToCart }: { input: string; filterProducts: (event: React.ChangeEvent<HTMLInputElement>) => void; productsToSell: Product[]; addToCart: (code: string) => () => void }) {
    return (
        <>
            <input
                onChange={filterProducts}
                value={input}
                className="w-full px-3 py-1.5 border border-gray-400 rounded-2xl"
                type="text"
                placeholder="Busca un producto por nombre o código..."
            />
            {productsToSell.slice(0, 5).map(product=>(
                <article key={product.code} className="border-b border-slate-300 pb-1 flex justify-between items-center">
                    <p className="text-lg font-semibold">{product.name} <span className="block font-light text-sm text-slate-600">Unidades: {product.stock}</span></p>
                    <div className="flex gap-3">
                        <p>${product.price}</p>
                        <button 
                            type="button" 
                            className="bg-blue-600 text-white text-lg px-2 rounded-lg"
                            onClick={addToCart(product.code)}
                        >
                            +
                        </button>
                    </div>
                </article>
            ))}
        </>
    )
}
 