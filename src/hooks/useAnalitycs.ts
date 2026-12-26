import { ActionType, type Move } from "../types"

export function useMovesAnalitycs({ filterMoves }:{ filterMoves: Move[] }){
    const totalMoney = filterMoves.reduce((acumulador, item)=>{
        if (item.actionType === ActionType.ENTRY) return acumulador

        const value = item.priceProduct ?? 0
        const quantity = item.quantity ?? 0
        return acumulador + value * quantity
    }, 0)

    const totalEfectivo = filterMoves.reduce((acumulador, item)=>{
        if (item.actionType === ActionType.ENTRY) return acumulador

        if (item.method === 'efectivo'){
            const value = item.priceProduct ?? 0
            const quantity = item.quantity ?? 0
            return acumulador + value * quantity
        }
        return acumulador
    }, 0)

    const totalTranferencia = filterMoves.reduce((acumulador, item)=>{
        if (item.actionType === ActionType.ENTRY) return acumulador

        if (item.method === 'transferencia'){
            const value = item.priceProduct ?? 0
            const quantity = item.quantity ?? 0
            return acumulador + value * quantity
        }
        return acumulador
    }, 0)
    
    return { totalMoney, totalEfectivo, totalTranferencia }
}
