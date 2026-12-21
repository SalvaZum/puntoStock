import { useFilterMoves } from "../hooks/useFilterMoves.tsx";
import { ActionType } from "../moves.ts";

export function ListOfMoves(){
    const { filterMoves: moves, date, changeDate } = useFilterMoves()
    
    return (
        <>
            <section className="flex flex-col gap-4 p-5 bg-white border border-gray-300 rounded-2xl">
                <div className="flex justify-between">
                    <div>
                        <p className="text-xl font-bold">Lista de movimientos</p>
                        <p className="text-sm text-gray-600">{moves.length} movimientos</p>
                    </div>
                    <select onChange={changeDate} value={date} name="month" id="monthSelector" className="w-80 px-2 border border-gray-400 rounded-2xl">
                        <option value={1}>Enero</option>
                        <option value={2}>Febrero</option>
                        <option value={3}>Marzo</option>
                        <option value={4}>Abril</option>
                        <option value={5}>Mayo</option>
                        <option value={6}>Junio</option>
                        <option value={7}>Julio</option>
                        <option value={8}>Agosto</option>
                        <option value={9}>Septiembre</option>
                        <option value={10}>Octubre</option>
                        <option value={11}>Noviembre</option>
                        <option value={12}>Diciembre</option>
                    </select>
                </div>
                {moves.length === 0 ? (
                    <p>No hay movimientos aun, este mes.</p>
                ) : (
                    <table className="w-full table-fixed">
                        <colgroup>
                            <col className="w-[35%]" />
                            <col className="w-[25%]" />
                            <col className="w-[20%]" />
                            <col className="w-[20%]" />
                        </colgroup>
                        <thead>
                            <tr>
                                <th className="text-gray-500 font-medium">Nombre</th>
                                <th className="text-gray-500 font-medium">Código</th>
                                <th className="text-gray-500 font-medium">Cantidad</th>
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
                                        <td>
                                            <span
                                                className={`inline-block rounded-2xl px-2.5 py-0.5 text-sm font-medium text-white ${
                                                    isEntry ? "bg-blue-600" : "bg-red-600"
                                                }`}
                                            >
                                                {isEntry ? "Entrada" : "Venta"}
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