import { useId } from "react"
import { IconLoad, IconCart, IconDelete } from "../assets/svg.tsx"
import { useHandleAddProduct } from "../hooks/useHandleAddProduct.tsx"
import { ActionType } from "../types.ts"
import { Scanner } from "./Scanner.tsx"
import { useScannUtils } from "../hooks/useScannerUtils.tsx"
import { useProductActions } from "../hooks/useProductActions.tsx"
import { useFiltersProduct } from "../hooks/useFilterProducts.tsx"
import { useHandleSaleOfProduct } from "../hooks/useHandleSaleOfProduct.tsx"

export function ProductForm(){
    const { listOfProducts } = useProductActions()
    const { handleSubmit, action, setAction} = useHandleAddProduct()
    const { method, setMethod, cart, addToCart, deleteFromCart, handleSumQuantity, handleSubQuantity, saleCart, total } = useHandleSaleOfProduct()
    const { scan, setScan, fetchProductsByCode, inputRef, nameRef } = useScannUtils()
    const { sortedProduct: productsToSell, filterProducts, input } = useFiltersProduct({ listOfProducts })
    
    const isEntry = action === ActionType.ENTRY
    const handleSelector = (value: string)=>()=>{ setAction(value) }

    // input id's
    const firstInput = useId()
    const secondInput = useId()
    const thirdInput = useId()
    const fourthInput = useId()

    return ( 
        <section className="flex my-2">
            <form className="w-full box-border max-w-full" onSubmit={(event)=>handleSubmit(event)}>
                <div className="grid grid-cols-2 gap-4 my-2">
                    <div onClick={handleSelector(ActionType.ENTRY)} className={`${ isEntry ? 'border-2 border-green-500 bg-green-50' : 'bg-white'} flex items-center gap-3 p-4 rounded-2xl `}>
                        <div className="rounded-lg bg-green-200 p-3 w-fit">
                            <IconLoad />
                        </div>
                        <div>
                            <p className="text-2xl font-semibold">Entrada de producto</p>
                            <p className="text-sm text-gray-600">Cargá un producto nuevo.</p>
                        </div>
                    </div>
                    <div onClick={handleSelector(ActionType.SELL)} className={`${ !isEntry ? 'border-2 border-blue-500 bg-blue-50' : 'bg-white'} flex items-center gap-3 p-4 rounded-2xl `}>
                        <div className="rounded-lg bg-blue-200 p-3 w-fit">
                            <IconCart />
                        </div>
                        <div>
                            <p className="text-2xl font-semibold">Venta de producto</p>
                            <p className="text-sm text-gray-600">Cobrá algún producto y descontá el stock</p>
                        </div>
                    </div>
                </div>

                <div className='flex flex-col md:flex-row'>
                    <div className={`w-full flex flex-col bg-white border border-gray-300 rounded-2xl p-3 gap-4`}>
                            { isEntry && (
                                <>
                                    <div className={`flex justify-between gap-4 flex-col ${isEntry ? 'md:flex-row' : '' }`}>
                                        <div className='flex flex-col'>
                                            <label className="text-sm font-semibold" htmlFor={firstInput}>Nombre:</label>
                                            <input ref={nameRef} required={isEntry ? true : false} className="border border-gray-300 rounded-2xl p-2" type="text" name="name" id={firstInput} placeholder="ex: lapicera" />
                                        </div>
                                    
                                        <div className='flex flex-col'>
                                            <label className="text-sm font-semibold" htmlFor={secondInput}>Codigo de barra:</label>
                                            <input ref={inputRef} className="border border-gray-300 rounded-2xl p-2" required={ isEntry ? false : true } type="text" name="code" id={secondInput} placeholder="ex: 0123456789" />
                                            <button 
                                                type="button" 
                                                className="bg-blue-200 mt-2 py-1 rounded-2xl text-blue-600 font-bold"
                                                onClick={()=>setScan(!scan)}
                                            >
                                                Escanear
                                            </button>
                                        </div>
                                            <div className='flex flex-col'>
                                                <label className="text-sm font-semibold" htmlFor={thirdInput}>Precio:</label>
                                                <input className="border border-gray-300 rounded-2xl p-2" required type="number" name="price" id={thirdInput} placeholder="ex: 100, 200, 300..." />
                                            </div>
                                            <div className='flex flex-col'>
                                                <label className="text-sm font-semibold" htmlFor={fourthInput}>Stock actual:</label>
                                                <input className="border border-gray-300 rounded-2xl p-2" type="number" name="stock" id={fourthInput} defaultValue={0} min={0} placeholder="ex: 100, 200, 300..." />
                                            </div>
                                    </div>    
                                    <button 
                                        type="submit"
                                        className={`text-center text-white py-2 rounded-2xl bg-blue-600`}
                                    > 
                                        Guardar producto
                                    </button>                       
                                </>
                            )}
                            { !isEntry && (
                                <>
                                    <input
                                        onChange={filterProducts}
                                        value={input}
                                        className="w-full px-3 py-1.5 border border-gray-400 rounded-2xl"
                                        type="text"
                                        placeholder="Busca un producto por nombre o código..."
                                    />
                                    {productsToSell.slice(0, 5).map(product=>(
                                        <article className="border-b border-slate-300 pb-1 flex justify-between items-center">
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
                            )}
                    </div>

                    {!isEntry && (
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
                                    <select value={method} onChange={(e)=>setMethod(e.target.value)} name="method" id="method" className="w-full px-3 py-1.5 border border-gray-400 rounded-2xl">
                                        <option value="">Seleccionar metodo de pago</option>
                                        <option value="efectivo">Efectivo</option>
                                        <option value="transferencia">Transferencia</option>
                                    </select>
                                    <button 
                                        type="button"
                                        onClick={saleCart}
                                        className="py-2 text-center text-white font-semibold text-lg bg-green-600 rounded-xl tracking-wider"
                                    >
                                        Cobrar: ${total}
                                    </button>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </form>
            {scan && (
                <Scanner setScan={setScan} onScan={fetchProductsByCode} />
            )}
        </section>
    )
}