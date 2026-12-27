import { useMovesAnalitycs } from "../hooks/useAnalitycs.ts";
import { useFilterMoves } from "../hooks/useFilterMoves.tsx";
import { usePagination } from "../hooks/usePagination.tsx";
import { useProductActions } from "../hooks/useProductActions.tsx";
import { useRecordActions } from "../hooks/useRecordActions.tsx";
import { type Move, ActionType, moveLabels } from "../types";

export function ListOfMoves(){
    const { listOfMoves } = useRecordActions()
    const { copyCode } = useProductActions()
    const { filterMoves, date, changeDate, changeCategory } = useFilterMoves({ listOfMoves })
    const { objectArraySliced: moves, isFirst, isLast, setCurrentPage } = usePagination<Move>({ objectArray: filterMoves })
    const { totalMoney, totalEfectivo, totalTranferencia } = useMovesAnalitycs({ filterMoves })

    return (
        <>
            <section className="grid grid-cols-1 md:grid-cols-3 my-3 gap-5">
                <div className="flex flex-col p-5 bg-green-50 border-2 border-green-500 rounded-2xl">
                    <p className="font-bold text-xl font-mono">Total del día</p>
                    <p className="text-lg text-green-800 font-semibold tracking-widest tabular-nums"> ${totalMoney} </p>
                </div>
                <div className="flex flex-col p-5 bg-green-50 border-2 border-blue-500 rounded-2xl">
                    <p className="font-bold text-xl font-mono">
                        Total del día <span className="block">en efectivo</span>
                    </p>
                    <p className="text-lg text-blue-800 font-semibold tracking-widest tabular-nums"> ${totalEfectivo} </p>
                </div>
                <div className="flex flex-col p-5 bg-green-50 border-2 border-indigo-500 rounded-2xl">
                    <p className="font-bold text-xl font-mono"> Total del día <span className="block">en transferencia</span> </p>
                    <p className="text-lg text-indigo-800 font-semibold tracking-widest tabular-nums"> ${totalTranferencia} </p>
                </div>
            </section>

            <section className="flex flex-col gap-4 p-4 sm:p-5 bg-white border border-gray-300 rounded-2xl">
                <div className="flex flex-col md:flex-row gap-3 md:gap-5 justify-between md:items-center">
                    <div>
                        <p className="text-xl font-bold">Lista de movimientos</p>
                        <p className="text-gray-600">{filterMoves.length} movimientos</p>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            className={`${
                                isFirst ? "opacity-50 cursor-not-allowed" : "hover:bg-blue-700"
                            } bg-blue-600 rounded-2xl text-white px-3 py-1.5`}
                            disabled={isFirst}
                            type="button"
                            onClick={() => setCurrentPage((prev) => prev - 1)}
                        >
                            Atrás
                        </button>
                        <button
                            className={`${
                                isLast ? "opacity-50 cursor-not-allowed" : "hover:bg-blue-700"
                            } bg-blue-600 rounded-2xl text-white px-3 py-1.5`}
                            disabled={isLast}
                            type="button"
                            onClick={() => setCurrentPage((prev) => prev + 1)}
                        >
                            Adelante
                        </button>
                    </div>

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
                                <th className="w-[28%] text-gray-500 font-medium py-2.5 px-2">
                                Nombre
                                </th>
                                <th className="w-[22%] text-gray-500 font-medium py-2.5 px-2">
                                Código
                                </th>
                                <th className="w-[14%] text-gray-500 font-medium py-2.5 px-2">
                                Cantidad
                                </th>
                                <th className="w-[18%] text-gray-500 font-medium py-2.5 px-2">
                                Tipo de pago
                                </th>
                                <th className="w-[18%] text-gray-500 font-medium py-2.5 px-2">
                                Acción
                                </th>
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
                                    <td className="py-2.5 px-2 text-center truncate" title={move.nameProduct}>
                                        {move.nameProduct}
                                    </td>
                                    <td
                                        className="py-2.5 px-2 text-center font-mono truncate underline decoration-dotted"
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
                                            className={`inline-block rounded-2xl px-2.5 py-0.5 font-medium truncate max-w-full ${
                                                move.method === "efectivo"
                                                ? "bg-green-300 text-green-950"
                                                : "bg-blue-300 text-blue-950"
                                            }`}
                                            >
                                            {move.method}
                                            </span>
                                        )}
                                    </td>
                                    <td className="py-2.5 px-2 text-center">
                                    <span
                                        className={`inline-block rounded-2xl px-2.5 py-0.5 font-medium text-white ${actionBadgeClass}`}
                                    >
                                        {moveLabels[move.actionType]}
                                    </span>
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