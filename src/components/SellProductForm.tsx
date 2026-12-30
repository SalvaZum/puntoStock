import { IconScanner } from "../assets/svg";
import type { Product } from "../types";

export function SellProductForm({ input, filterProducts, productsToSell, addToCart, scan, setScan, inputRef }: { input: string; filterProducts: (event: React.ChangeEvent<HTMLInputElement>) => void; productsToSell: Product[]; addToCart: (code: string) => () => void; scan: boolean; setScan: React.Dispatch<React.SetStateAction<boolean>>; inputRef: React.RefObject<HTMLInputElement | null> }) {
    return (
        <>
            <div className="flex flex-row gap-2 items-end">
                <input
                    ref={inputRef}
                    onChange={filterProducts}
                    value={input}
                    className="w-full px-3 py-1.5 border border-gray-400 rounded-2xl"
                    type="text"
                    placeholder="Busca un producto por nombre o código..."
                />
                <button 
                    type="button" 
                    className="bg-blue-200 flex gap-2 px-3 py-2 h-fit w-fit md:w-fit rounded-2xl text-blue-600 font-bold"
                    onClick={()=>setScan(!scan)}
                >
                    <IconScanner  />
                    Escanear
                </button>
            </div>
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
 