import type { Move } from "../types.d.ts";

export function ListOfMoves({ listOfMoves }:{ listOfMoves: Move[] }){
    return(
        <>
            { 
                listOfMoves.length === 0 ?
                    <p>No hay movimientos aun</p> :
                    <table width='100%'>
                        <thead>
                            <tr>
                                <th>Nombre</th>
                                <th>Código</th>
                                <th>Cantidad</th>
                                <th>Acción</th>
                            </tr>
                        </thead>
                        <tbody>
                            {listOfMoves.map((move, index)=>(
                                <tr key={`${move.codeProduct}-${move.actionType}-${index}`}>
                                    <td>{move.nameProduct}</td>
                                    <td>{move.codeProduct}</td>
                                    <td>{move.quantity}</td>
                                    <td>{move.actionType === 'ENTRY' ? 'Entrada' : 'Venta'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
            }
        </>
    )
}