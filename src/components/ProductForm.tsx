import { useId, useState } from "react"
import { IconLoad, IconCart } from "../assets/svg.tsx"
import { useProductActions } from "../hooks/productActions.tsx"
import { ActionType } from "../moves.ts"

export function ProductForm(){
    const { handleSubmit } = useProductActions()
    const [action, setAction] = useState<string>(ActionType.ENTRY)

    const handleSelector = (value: string)=>{ setAction(value) }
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
                    <div onClick={()=>handleSelector(ActionType.ENTRY)} className={`${action === ActionType.ENTRY && 'border-2 border-green-500'} bg-white p-4 rounded-2xl `}>
                        <div className="rounded-lg bg-green-200 p-3 w-fit">
                            <IconLoad />
                        </div>
                        <p className="text-2xl font-semibold my-2">Entrada de producto</p>
                        <p className="text-sm text-gray-600">Cargá un producto nuevo.</p>
                    </div>
                    <div onClick={()=>handleSelector(ActionType.SELL)} className={`${action === ActionType.SELL && 'border-2 border-blue-500'} bg-white p-4 rounded-2xl `}>
                        <div className="rounded-lg bg-blue-200 p-3 w-fit">
                            <IconCart />
                        </div>
                        <p className="text-2xl font-semibold my-2">Venta de producto</p>
                        <p className="text-sm text-gray-600">Cobrá algún producto y descontá el stock</p>
                    </div>
                </div>

                <div className="w-full flex flex-col bg-white border border-gray-300 rounded-2xl p-3 gap-4">
                    <div className=" flex justify-between">
                        <div className='flex flex-col'>
                            <label className="text-sm font-semibold" htmlFor={firstInput}>Nombre:</label>
                            <input className="border border-gray-300 rounded-2xl p-2" required type="text" name="name" id={firstInput} placeholder="ex: lapicera" />
                        </div>
                        
                        <div className='flex flex-col'>
                            <label className="text-sm font-semibold" htmlFor={secondInput}>Codigo de barra:</label>
                            <input className="border border-gray-300 rounded-2xl p-2" required={ action === ActionType.ENTRY ? false : true } type="text" name="code" id={secondInput} placeholder="ex: 0123456789" />
                        </div>
                        { action === ActionType.ENTRY && (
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
                        { action === ActionType.SELL && (
                            <div className='flex flex-col'>
                                <label className="text-sm font-semibold" htmlFor={fifthInput}>Cantidad a vender:</label>
                                <input className="border border-gray-300 rounded-2xl p-2" type="number" name="quantity" id={fifthInput} defaultValue={1} min={1} placeholder="ex: 10, 20, 30..." />
                            </div>
                        )}
                    </div>
                    <button 
                        type="submit"
                        className={`text-center text-white py-2 rounded-2xl ${action === ActionType.ENTRY ? 'bg-blue-600' : 'bg-red-600'}`}
                    > 
                        {action === ActionType.ENTRY ? 'Guardar producto' : 'Vender producto'}
                    </button>
                </div>
            </form>
        </section>
    )
}