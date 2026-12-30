import { useId } from "react";
import { IconScanner } from "../assets/svg";

export function EntryProductForm({ isEntry, nameRef, inputRef, scan, setScan }: { isEntry: boolean; nameRef: React.RefObject<HTMLInputElement | null>; inputRef: React.RefObject<HTMLInputElement | null>; scan: boolean; setScan: React.Dispatch<React.SetStateAction<boolean>>}) {
    const firstInput = useId()
    const secondInput = useId()
    const thirdInput = useId()
    const fourthInput = useId()

    return (
        <>
            <div className='flex justify-between gap-4 flex-col'>
                <div className='grid grid-cols-2 gap-2'>
                    <div className='flex flex-col'>
                        <label className="text-sm font-semibold" htmlFor={firstInput}>Nombre: <span className="text-xs text-slate-500">(obligatorio)</span></label>
                        <input ref={nameRef} required className="border border-gray-300 rounded-2xl p-2" type="text" name="name" id={firstInput} placeholder="ex: lapicera" />
                    </div>

                    <div className="flex flex-col md:flex-row items-end gap-2">
                        <div className='flex flex-col w-full'>
                            <label className="text-sm font-semibold" htmlFor={secondInput}>Codigo de barra:</label>
                            <input ref={inputRef} className="border border-gray-300 rounded-2xl p-2" required={ isEntry ? false : true } type="text" name="code" id={secondInput} placeholder="ex: 0123456789" />
                        </div>
                        
                        <button 
                            type="button" 
                            className="bg-blue-200 flex gap-2 px-3 py-2 h-fit w-full md:w-fit rounded-2xl text-blue-600 font-bold"
                            onClick={()=>setScan(!scan)}
                        >
                            <IconScanner  />
                            Escanear
                        </button>
                    </div>
                </div>
                <div className='grid grid-cols-2 gap-2'>
                    <div className='flex flex-col'>
                        <label className="text-sm font-semibold" htmlFor={thirdInput}>Precio: <span className="text-xs text-slate-500">(obligatorio)</span></label>
                        <input className="border border-gray-300 rounded-2xl p-2" required type="number" name="price" id={thirdInput} placeholder="ex: 100, 200, 300..." />
                    </div>

                    <div className='flex flex-col'>
                        <label className="text-sm font-semibold" htmlFor={fourthInput}>Stock actual:</label>
                        <input className="border border-gray-300 rounded-2xl p-2" type="number" name="stock" id={fourthInput} defaultValue={0} min={0} placeholder="ex: 100, 200, 300..." />
                    </div>
                </div>
            </div>    
            <button 
                type="submit"
                className={`text-center text-white py-2 rounded-2xl bg-blue-600`}
            > 
                Guardar producto
            </button>  
        </>
    )
}
