import { useId, useState } from "react"

export function ProductForm(
    { handleSubmit }: { handleSubmit: (event: React.SubmitEvent<HTMLFormElement>) => void }
){
    const [action, setAction] = useState('ENTRY')
    // input id's
    const firstInput = useId()
    const secondInput = useId()
    const thirdInput = useId()
    const fourthInput = useId()
    const fifthInput = useId()
    const sixthInput = useId()

    const handleSelector = (event: React.ChangeEvent<HTMLSelectElement>)=>{
        const newValue = event.target.value
        setAction(newValue)
    }

    return (
        <form className="w-1/2" onSubmit={handleSubmit}>
            <div>
                <label htmlFor={sixthInput}>Tipo de acción:</label>
                <select onChange={handleSelector} required name="typeAction" id={sixthInput}>
                    <option value="ENTRY">Entrada</option>
                    <option value="SELL">Venta</option>
                    <option value="QUERY">Consulta</option>
                </select>
            </div>
            { action !== 'QUERY' ? 
                <div>
                    <label htmlFor={firstInput}>Nombre:</label>
                    <input required type="text" name="name" id={firstInput} placeholder="ex: lapicera" />
                </div>
            : ''}
            <div>
                <label htmlFor={secondInput}>Codigo de barra:</label>
                <input required type="text" name="code" id={secondInput} placeholder="ex: 0123456789" />
            </div>
            { action === 'ENTRY' ? (
                <>
                    <div>
                        <label htmlFor={thirdInput}>Precio:</label>
                        <input required type="number" name="price" id={thirdInput} placeholder="ex: 100, 200, 300..." />
                    </div>
                    <div>
                        <label htmlFor={fourthInput}>Stock actual:</label>
                        <input type="number" name="stock" id={fourthInput} defaultValue={0} min={0} placeholder="ex: 100, 200, 300..." />
                    </div>
                </>
            ) : ''
            }
            { action === 'SELL' ? (
                <div>
                    <label htmlFor={fifthInput}>Cantidad a vender:</label>
                    <input type="number" name="quantity" id={fifthInput} defaultValue={1} min={1} placeholder="ex: 10, 20, 30..." />
                </div>
            ) : '' }
            <button type="submit">{action === 'ENTRY' ? 'Guardar producto' : action === 'SELL' ? 'Vender producto' : 'Consultar producto'}</button>
        </form>
    )
}