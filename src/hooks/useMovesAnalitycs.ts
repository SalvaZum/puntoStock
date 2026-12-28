import { ActionType, type Move } from "../types"

export function useMovesAnalitycs({ moves }:{ moves: Move[] }){
    const totalMoney = moves.reduce((acumulador, item)=>{
        if (item.actionType === ActionType.ENTRY) return acumulador

        const value = item.priceProduct ?? 0
        const quantity = item.quantity ?? 0
        return acumulador + value * quantity
    }, 0)
    
    const totalEfectivo = moves.reduce((acumulador, item)=>{
        if (item.actionType === ActionType.ENTRY) return acumulador
        
        if (item.method === 'efectivo'){
            const value = item.priceProduct ?? 0
            const quantity = item.quantity ?? 0
            return acumulador + value * quantity
        }
        return acumulador
    }, 0)
    
    const totalTranferencia = moves.reduce((acumulador, item)=>{
        if (item.actionType === ActionType.ENTRY) return acumulador
        
        if (item.method === 'transferencia'){
            const value = item.priceProduct ?? 0
            const quantity = item.quantity ?? 0
            return acumulador + value * quantity
        }
        return acumulador
    }, 0)
    
    const moveTotal = moves.filter(item => item.actionType !== ActionType.ENTRY).length
    const moveEfectivo = moves.filter((item)=> item.method === 'efectivo').length
    const moveTransferencia = moves.filter((item)=> item.method === 'transferencia').length

    return { totalMoney, totalEfectivo, totalTranferencia, moveTotal, moveEfectivo, moveTransferencia}
}
