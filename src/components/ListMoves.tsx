import { useRecordActions } from "../hooks/recordActions.tsx";

export function ListOfMoves(){
    const { listOfMoves } = useRecordActions()

    return (
        <section className="flex flex-col gap-4 p-5 m-3 mb-0 bg-white border border-gray-300 rounded-2xl">
            <p className="text-xl font-bold">Lista de movimientos</p>
            <div className="text-sm text-gray-600">
                <p>{listOfMoves.length} movimientos</p>
            </div>
            {listOfMoves.length === 0 ? (
                <p>No hay movimientos aun</p>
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
                        {listOfMoves.map((move, index) => {
                            const isEntry = move.actionType === "ENTRY";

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
    );
}