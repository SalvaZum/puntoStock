import { useState } from "react";
import { IconDelete } from "../assets/svg";
import type { Product } from "../types";

export function SellCart({ cart, handleSumQuantity, handleSubQuantity, deleteFromCart, method, setMethod, saleCart, isSelling, total }: { cart: Product[]; handleSumQuantity: (code: string) => () => void; handleSubQuantity: (code: string) => () => void; deleteFromCart: (code: string) => () => void; method: string; setMethod: React.Dispatch<React.SetStateAction<string>>; saleCart: () => void; isSelling: boolean, total: number }) {
    const [input2, setInput2] = useState<number>();
    
    return (
        <>
            <div className='w-full min-h-40 flex flex-col bg-white border border-gray-300 rounded-2xl p-3 gap-4'>
                {cart.length === 0 && <p className="text-center mt-10">No hay productos aun</p>}
                {cart.map((product)=>(
                    <div key={product.code} className="flex justify-between text-center pb-2 border-b border-slate-300">
                        <p className="flex items-center justify-around">{product.name} · ${product.price}</p>
                        <div className="flex items-center">
                            <button
                                type="button"
                                className="bg-blue-200 hover:bg-blue-300 rounded-s-2xl text-blue-600 font-bold px-3 py-1.5"
                                onClick={handleSumQuantity(product.code)}
                            >
                                +
                            </button>
                            <span className="bg-blue-200 text-lg px-2 py-1">{product.quantity}</span>
                            <button
                                type="button"
                                className="bg-blue-200 hover:bg-blue-300 rounded-e-2xl text-blue-600 font-bold px-3 py-1.5"
                                onClick={handleSubQuantity(product.code)}
                            >
                                -
                            </button>
                            <button 
                                type="button" className="bg-red-600 rounded-xl p-2 ms-3" 
                                onClick={deleteFromCart(product.code)}
                            >
                                <IconDelete />
                            </button>
                        </div>
                    </div>
                ))}
                <div className="mt-auto flex flex-col gap-3">
                    {method === 'efectivo' && (
                        <div className="flex md:flex-row flex-col justify-center gap-2">
                            <div className="w-full md:w-1/2">
                                <label htmlFor="pagar">Pagar con:</label>
                                <input value={input2} id="paar" onChange={(e)=>setInput2(Number(e.target.value))} className="w-full px-2 py-1 border border-gray-400 rounded-2xl" type="number" placeholder="100, 125, 200..." />
                            </div>
                            <div className="w-full md:w-1/2 bg-slate-200 rounded-xl p-2">
                                <strong className="flex justify-between">Total: <span>{total}</span></strong>
                                <small className="text-green flex justify-between">Vuelto: <span>{(input2 || 0) - total}</span></small>
                            </div>
                        </div>
                    )}
                    <select value={method} onChange={(e)=>setMethod(e.target.value)} name="method" id="method" className="w-full px-3 py-1.5 border border-gray-400 rounded-2xl">
                        <option value="">Seleccionar metodo de pago</option>
                        <option value="efectivo">Efectivo</option>
                        <option value="transferencia">Transferencia</option>
                        <option value="tarjeta">Tarjeta</option>
                    </select>
                    <button 
                        type="button"
                        onClick={saleCart}
                        disabled={cart.length === 0 || method === "" || isSelling}
                        className={`${cart.length === 0 || method === "" || !!isSelling ? "opacity-50" : ""} py-2 text-center text-white font-semibold text-lg bg-green-600 rounded-xl tracking-wider`}
                    >
                        {isSelling ? `Cobrando: ${total}` : `Cobrar: ${total}`}
                    </button>
                </div>
            </div>
        </>
    )
}
