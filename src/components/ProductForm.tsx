import { useId } from "react"
import { IconLoad, IconCart, IconDelete } from "../assets/svg.tsx"
import { useHandleForm } from "../hooks/useHandleForm.tsx"
import { ActionType } from "../types.ts"
import { Scanner } from "./Scanner.tsx"
import { useScannUtils } from "../hooks/useScannerUtils.tsx"

export function ProductForm(){
    const { handleSubmit, action, setAction, cart, saleCart, deleteFromCart, total } = useHandleForm()
    const { scan, setScan, fetchProductsByCode, inputRef, nameRef } = useScannUtils()
    
    const isEntry = action === ActionType.ENTRY
    const handleSelector = (value: string)=>()=>{ setAction(value) }

    // input id's
    const firstInput = useId()
    const secondInput = useId()
    const thirdInput = useId()
    const fourthInput = useId()
    const fifthInput = useId()

    return ( 
        <section className="flex my-2">
            <form className="w-full box-border max-w-full" onSubmit={(event)=>handleSubmit(event, action)}>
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
                        <div className={`flex justify-between gap-4 flex-col ${isEntry ? 'md:flex-row' : '' }`}>
                            { isEntry && (
                                <div className='flex flex-col'>
                                    <label className="text-sm font-semibold" htmlFor={firstInput}>Nombre:</label>
                                    <input ref={nameRef} required={isEntry ? true : false} className="border border-gray-300 rounded-2xl p-2" type="text" name="name" id={firstInput} placeholder="ex: lapicera" />
                                </div>
                            ) }
                            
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
                            { isEntry && (
                                <>
                                    <div className='flex flex-col'>
                                        <label className="text-sm font-semibold" htmlFor={thirdInput}>Precio:</label>
                                        <input className="border border-gray-300 rounded-2xl p-2" required type="number" name="price" id={thirdInput} placeholder="ex: 100, 200, 300..." />
                                    </div>
                                    <div className='flex flex-col'>
                                        <label className="text-sm font-semibold" htmlFor={fourthInput}>Stock actual:</label>
                                        <input className="border border-gray-300 rounded-2xl p-2" type="number" name="stock" id={fourthInput} defaultValue={0} min={0} placeholder="ex: 100, 200, 300..." />
                                    </div>
                                </>
                            )}
                            { !isEntry && (
                                <>
                                    <div className='flex flex-col'>
                                        <label className="text-sm font-semibold" htmlFor={fifthInput}>Cantidad a vender:</label>
                                        <input className="border border-gray-300 rounded-2xl p-2" type="number" name="quantity" id={fifthInput} defaultValue={1} min={1} placeholder="ex: 10, 20, 30..." />
                                    </div>
                                    <div className='flex flex-col'>
                                        <label className="text-sm font-semibold" htmlFor={fifthInput}>Metodo de pago:</label>
                                        <select required defaultValue={''} className="border border-gray-300 rounded-2xl p-2" name="method" id="method">
                                            <option value="">Seleciona el metodo de pago</option>
                                            <option value="efectivo">Efectivo</option>
                                            <option value="transferencia">Transferencia</option>
                                        </select>
                                    </div>
                                </>
                            )}
                        </div>                           
                        <button 
                            type="submit"
                            className={`text-center text-white py-2 rounded-2xl bg-blue-600`}
                        > 
                            {isEntry ? 'Guardar producto' : 'Agregar a la compra'}
                        </button>
                        { !isEntry && <button type="button" onClick={saleCart} className="bg-red-600 rounded-2xl text-white py-2">Vender carrito</button> } 
                    </div>

                    {!isEntry && (
                        <>
                            <div className='w-full min-h-40 flex flex-col bg-white border border-gray-300 rounded-2xl p-3 gap-4'>
                                {cart.length === 0 && <p className="text-center mt-10">No hay productos aun</p>}
                                {cart.map((product)=>(
                                    <div key={product.code} className="text-center pb-2 border-b border-slate-300">
                                        <p className="flex items-center justify-around">{product.name} · ${product.price} · {product.quantity} unidad/es · {product.method} 
                                            <button 
                                                type="button" className="bg-red-600 rounded-xl p-2" 
                                                onClick={()=>deleteFromCart(product.code)}
                                            >
                                                <IconDelete />
                                            </button>
                                        </p>
                                    </div>
                                ))}
                                <p className="mt-auto text-center font-semibold text-lg bg-slate-300 rounded-xl tracking-wider">Total a cobrar: ${total}</p>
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