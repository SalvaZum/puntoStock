import { useMovesAnalitycs } from "../hooks/useAnalitycs.ts";
import { useFilterMoves } from "../hooks/useFilterMoves.tsx";
import { usePagination } from "../hooks/usePagination.tsx";
import { useRecordActions } from "../hooks/useRecordActions.tsx";
import { type Move, ActionType, moveLabels } from "../types";

export function ListOfMoves(){
    const { listOfMoves } = useRecordActions()
    const { filterMoves, date, changeDate, changeCategory } = useFilterMoves({ listOfMoves })
    const { objectArraySliced: moves, isFirst, isLast, setCurrentPage } = usePagination<Move>({ objectArray: filterMoves })
    const { totalMoney, totalEfectivo, totalTranferencia } = useMovesAnalitycs({ filterMoves })

    return (
        <>
            <section className="grid grid-cols-3 my-3 gap-5">
                <div className="flex flex-col p-5 bg-green-50 border-2 border-green-500 rounded-2xl">
                    <p className="font-bold text-xl font-mono">Total del día</p>
                    <p className="text-lg text-green-800 font-semibold tracking-widest">${totalMoney}</p>
                </div>
                <div className="flex flex-col p-5 bg-green-50 border-2 border-blue-500 rounded-2xl">
                    <p className="font-bold text-xl font-mono">Total del día <span className="text-sm block">en efectivo</span></p>
                    <p className="text-lg text-blue-800 font-semibold tracking-widest">${totalEfectivo}</p>
                </div>
                <div className="flex flex-col p-5 bg-green-50 border-2 border-indigo-500 rounded-2xl">
                    <p className="font-bold text-xl font-mono">Total del día <span className="text-sm block">en transferencia</span></p>
                    <p className="text-lg text-indigo-800 font-semibold tracking-widest">${totalTranferencia}</p>
                </div>
            </section>

            <section className="flex flex-col gap-4 p-5 bg-white border border-gray-300 rounded-2xl">
                <div className="flex justify-between items-center">
                    <div>
                        <p className="text-xl font-bold">Lista de movimientos</p>
                        <p className="text-sm text-gray-600">{listOfMoves.length} movimientos</p>
                    </div>
                    <div>
                        <button className={`${isFirst ? 'opacity-50' : ''} bg-blue-600 rounded-2xl text-white px-2 mx-1`} disabled={isFirst}  type="button" onClick={()=>setCurrentPage(prev=>prev-1)}>Atras</button>
                        <button className={`${isLast ? 'opacity-50' : ''} bg-blue-600 rounded-2xl text-white px-2 mx-1`} disabled={isLast}  type="button" onClick={()=>setCurrentPage(prev=>prev+1)}>Adelante</button>
                    </div>
                    <select onChange={changeCategory} className="w-30 px-2 border border-gray-400 rounded-2xl" name="category" id="category">
                        <option value="">Todos</option>
                        <option value="ENTRY">Entrada</option>
                        <option value="SELL">Venta</option>
                        <option value="DELETE">Eliminado</option>
                    </select>
                    <input type="date" name="dateInput" id="dateInput" onChange={changeDate} value={date} />
                </div>
                {moves.length === 0 ? (
                    <p>No hay movimientos aun, este mes.</p>
                ) : (
                    <table className="w-full table-fixed">
                        <colgroup>
                            <col className="w-[25%]" />
                            <col className="w-[25%]" />
                            <col className="w-[20%]" />
                            <col className="w-[20%]" />
                            <col className="w-[20%]" />
                        </colgroup>
                        <thead>
                            <tr>
                                <th className="text-gray-500 font-medium">Nombre</th>
                                <th className="text-gray-500 font-medium">Código</th>
                                <th className="text-gray-500 font-medium">Cantidad</th>
                                <th className="text-gray-500 font-medium">Tipo de pagó</th>
                                <th className="text-gray-500 font-medium">Acción</th>
                            </tr>
                        </thead>
                        <tbody>
                            {moves.map((move, index) => {
                                const isEntry = move.actionType === ActionType.ENTRY;

                                return (
                                    <tr
                                        key={`${move.codeProduct}-${move.actionType}-${index}`}
                                        className="border-b border-gray-300 *:text-center *:py-2"
                                    >
                                        <td className="truncate px-2">{move.nameProduct}</td>
                                        <td className="truncate px-2">{move.codeProduct}</td>
                                        <td className="tabular-nums">{move.quantity}</td>
                                        <td className="tabular-nums">
                                            {
                                                move.method && 
                                                <span className={`rounded-2xl px-3 py-0.5 ${move.method === 'efectivo' ? 'bg-green-300 text-green-950' : 'bg-blue-300 text-blue-950'}`}>
                                                    {move.method}
                                                </span>
                                            }
                                        </td>
                                        <td>
                                            <span
                                                className={`inline-block rounded-2xl px-2.5 py-0.5 text-sm font-medium text-white ${
                                                    isEntry ? "bg-blue-600" : "bg-red-600"
                                                }`}
                                            >
                                                {moveLabels[move.actionType]}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                )}
            </section>
        </>
    );
}