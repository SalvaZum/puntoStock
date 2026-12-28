import { IconCart, IconLoad } from "../assets/svg";
import { ActionType } from "../types";

export function ButtonSelectorAction({ handleSelector, isEntry }: { handleSelector: (value: ActionType) => () => void; isEntry: boolean }){
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-2">
            <div role="button" onClick={handleSelector(ActionType.ENTRY)} className={`${ isEntry ? 'border-2 border-green-500 bg-green-50' : 'bg-white'} flex items-center gap-3 p-4 rounded-2xl `}>
                <div className="rounded-lg bg-green-200 p-3 w-fit">
                    <IconLoad />
                </div>
                <div>
                    <p className="text-2xl font-semibold">Entrada de producto</p>
                    <p className="text-sm text-gray-600">Cargá un producto nuevo.</p>
                </div>
            </div>
            <div role="button" onClick={handleSelector(ActionType.SELL)} className={`${ !isEntry ? 'border-2 border-blue-500 bg-blue-50' : 'bg-white'} flex items-center gap-3 p-4 rounded-2xl `}>
                <div className="rounded-lg bg-blue-200 p-3 w-fit">
                    <IconCart />
                </div>
                <div>
                    <p className="text-2xl font-semibold">Venta de producto</p>
                    <p className="text-sm text-gray-600">Cobrá algún producto y descontá el stock</p>
                </div>
            </div>
        </div>
    )
}