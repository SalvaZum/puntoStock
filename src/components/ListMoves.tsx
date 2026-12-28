import { useMovesAnalitycs } from "../hooks/useMovesAnalitycs.ts";
import { useFilterMoves } from "../hooks/useFilterMoves.tsx";
import { usePagination } from "../hooks/usePagination.tsx";
import { useProductActions } from "../hooks/useProductActions.tsx";
import { useRecordActions } from "../hooks/useRecordActions.tsx";
import { type Move, ActionType, moveLabels } from "../types";
import { NavigationButtons } from "./NavigationButtons.tsx";

export function MovesAnalitycs({ moves }:{ moves: Move[] }){
    const { totalMoney, totalEfectivo, totalTranferencia, moveTotal, moveEfectivo, moveTransferencia } = useMovesAnalitycs({ moves })

    return (
        <section className="hidden md:grid grid-cols-1 md:grid-cols-3 my-3 gap-5">
            <div className="flex flex-col p-5 bg-white rounded-2xl hover:-translate-y-3 transition-transform duration-300">
                <div className="flex items-center gap-2 mb-1">
                    <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                    <p className="font-mono text-slate-600">Total en ventas</p>
                </div>
                <p className="text-xl font-bold tracking-widest tabular-nums"> ${totalMoney} <span className="block text-sm font-light">{moveTotal} ventas</span></p>
            </div>
            <div className="flex flex-col p-5 bg-white rounded-2xl hover:-translate-y-3 transition-transform duration-300">
                <div className="flex items-center gap-2 mb-1">
                    <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                    <p className="font-mono text-slate-600">Efectivo</p>
                </div>
                <p className="text-xl font-bold tracking-widest tabular-nums"> ${totalEfectivo} <span className="block text-sm font-light">{moveEfectivo} ventas</span></p>
            </div>
            <div className="flex flex-col p-5 bg-white rounded-2xl hover:-translate-y-3 transition-transform duration-300">
                <div className="flex items-center gap-2 mb-1">
                    <div className="w-3 h-3 bg-indigo-600 rounded-full"></div>
                    <p className="font-mono text-slate-600">Transferencia</p>
                </div>
                <p className="text-xl font-bold tracking-widest tabular-nums"> ${totalTranferencia} <span className="block text-sm font-light">{moveTransferencia} ventas</span></p>
            </div>
        </section>
    )
}

export function ListOfMoves(){
    const { listOfMoves } = useRecordActions()
    const { copyCode } = useProductActions()
    const { date, changeDate, changeCategory, sortedMoves, setSort } = useFilterMoves({ listOfMoves })
    const { objectArraySliced: moves, isFirst, isLast, currentPage, setCurrentPage } = usePagination<Move>({ objectArray: sortedMoves })

    return (
        <>
            <MovesAnalitycs moves={sortedMoves} />

            <section className="flex flex-col gap-4 p-4 sm:p-5 bg-white border border-gray-300 rounded-2xl">
                <div className="flex flex-col md:flex-row gap-3 md:gap-5 justify-between md:items-center">
                    <div>
                        <p className="text-xl font-bold">Lista de movimientos</p>
                        <p className="text-gray-600">{sortedMoves.length} movimientos</p>
                    </div>

                    <NavigationButtons isFirst={isFirst} isLast={isLast} currentPage={currentPage} setCurrentPage={setCurrentPage} />

                    <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
                        <select
                            onChange={changeCategory}
                            className="w-full sm:w-36 px-3 py-1.5 border border-gray-400 rounded-2xl bg-white"
                            name="category"
                            id="category"
                        >
                            <option value="">Todos</option>
                            <option value="ENTRY">Entrada</option>
                            <option value="SELL">Venta</option>
                            <option value="DELETE">Eliminado</option>
                        </select>

                        <input
                            type="date"
                            name="dateInput"
                            id="dateInput"
                            onChange={changeDate}
                            value={date}
                            className="w-full sm:w-auto px-3 py-1.5 border border-gray-400 rounded-2xl bg-white"
                        />
                    </div>
                </div>

                {moves.length === 0 ? (
                <p className="text-center py-6 text-gray-600">
                    No hay movimientos aún, este mes.
                </p>
                ) : (
                <>
                    <div className="flex flex-col gap-3 md:hidden">
                    {moves.map((move, index) => {
                        const isEntry = move.actionType === ActionType.ENTRY;
                        const actionBadgeClass =
                        move.actionType === ActionType.DELETE
                            ? "bg-gray-700"
                            : isEntry
                            ? "bg-blue-600"
                            : "bg-red-600";

                        return (
                        <article
                            key={`${move.codeProduct}-${move.actionType}-${index}`}
                            className="rounded-xl border border-gray-200 bg-gray-50/60 p-3.5 flex flex-col gap-2"
                        >
                            <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0">
                                    <p className="font-semibold wrap-break-words">{move.nameProduct}</p>
                                    <p 
                                        onClick={copyCode(move.codeProduct)}
                                        className="font-mono text-gray-600 break-all mt-0.5 underline decoration-dotted">
                                    {move.codeProduct}
                                    </p>
                                </div>
                                <span
                                    className={`shrink-0 rounded-2xl px-2.5 py-0.5 font-medium text-white ${actionBadgeClass}`}
                                >
                                    {moveLabels[move.actionType]}
                                </span>
                            </div>

                                <div className="flex items-center justify-between pt-1 border-t border-gray-200/80">
                                <span className="text-gray-600 tabular-nums">
                                    Cantidad: <strong className="text-gray-900">{move.quantity ?? 0}</strong>
                                </span>
                                {move.method && (
                                    <span
                                    className={`rounded-2xl px-2.5 py-0.5 font-medium ${
                                        move.method === "efectivo"
                                        ? "bg-green-300 text-green-950"
                                        : "bg-blue-300 text-blue-950"
                                    }`}
                                    >
                                    {move.method}
                                    </span>
                                )}
                            </div>
                        </article>
                        );
                    })}
                    </div>

                    <div className="hidden md:block w-full rounded-xl border border-gray-200">
                        <table className="w-full table-fixed border-collapse">
                            <thead>
                                <tr className="bg-gray-50 border-b border-gray-200">
                                    <th className="w-[18%] text-gray-500 font-medium py-2.5 px-2"> Acción  </th>
                                    <th onClick={()=>setSort('NAME')} className="w-[28%] text-gray-500 cursor-pointer font-medium py-2.5 px-2"> Nombre  </th>
                                    <th onClick={()=>setSort('CODE')} className="w-[22%] text-gray-500 cursor-pointer font-medium py-2.5 px-2"> Código  </th>
                                    <th onClick={()=>setSort('QUANTITY')} className="w-[14%] text-gray-500 cursor-pointer font-medium py-2.5 px-2"> Cantidad  </th>
                                    <th className="w-[18%] text-gray-500 font-medium py-2.5 px-2"> Tipo de pago  </th>
                                </tr>
                            </thead>
                            <tbody>
                            {moves.map((move, index) => {
                                const isEntry = move.actionType === ActionType.ENTRY;
                                const actionBadgeClass =
                                move.actionType === ActionType.DELETE
                                    ? "bg-gray-700"
                                    : isEntry
                                    ? "bg-blue-600"
                                    : "bg-red-600";

                                return (
                                <tr
                                    key={`${move.codeProduct}-${move.actionType}-${index}`}
                                    className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50"
                                >
                                    <td className="py-2.5 px-2 text-center">
                                        <span
                                            className={`inline-block rounded-2xl px-2.5 py-0.5 font-medium text-white ${actionBadgeClass}`}
                                        >
                                            {moveLabels[move.actionType]}
                                        </span>
                                    </td>
                                    <td className="py-2.5 px-2 text-center truncate" title={move.nameProduct}>
                                        {move.nameProduct}
                                    </td>
                                    <td
                                        className="py-2.5 px-2 text-center font-mono truncate underline decoration-dotted cursor-pointer"
                                        title={move.codeProduct}
                                        onClick={copyCode(move.codeProduct)}
                                    >
                                        {move.codeProduct}
                                    </td>
                                    <td className="py-2.5 px-2 text-center tabular-nums">
                                        {move.quantity ?? 0}
                                    </td>
                                    <td className="py-2.5 px-2 text-center">
                                        {move.method && (
                                            <span
                                                className='inline-block rounded-2xl px-2.5 py-0.5 truncate max-w-full'
                                            >
                                            {move.method}
                                            </span>
                                        )}
                                    </td>
                                </tr>
                                );
                            })}
                            </tbody>
                        </table>
                    </div>
                </>
                )}
            </section>
        </>
    );
}