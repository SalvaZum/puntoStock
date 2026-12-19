import type { Product, Code } from "../types"

interface Props{
    handleDelete: (code: Code) => void;
    listOfProducts: Product[];
    handleSumStock: (code: Code) => void;
    handleSubStock: (code: Code) => void;
}

export function ListProducts( { handleDelete, listOfProducts, handleSumStock, handleSubStock } : Props ){
    return (
    <>
        {
            listOfProducts.length === 0 ?
                <p>No hay productos aun</p> :
                <table width='100%'>
                    <thead>
                        <tr>
                            <th>Nombre</th>
                            <th>Código</th>
                            <th>Precio</th>
                            <th>Stock</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {listOfProducts.map(item => {
                            const classList = item.stock <= 5 ? 'text-red-600 font-bold' : ''

                            return <tr key={item.code} className={classList}>
                                <td>{item.name}</td>
                                <td>{item.code}</td>
                                <td>${item.price}</td>
                                <td>{item.stock}</td>
                                <td className="*:mx-3">
                                    <button
                                        type="button"
                                        className="bg-blue-600 rounded-2xl text-white px-2 py-1"
                                        onClick={() => handleSumStock(item.code)}
                                    >
                                        Agregar
                                    </button>
                                    <button
                                        type="button"
                                        className="bg-blue-600 rounded-2xl text-white px-2 py-1"
                                        onClick={() => handleSubStock(item.code)}
                                    >
                                        Quitar
                                    </button>
                                    <button 
                                        type="button"
                                        className="bg-red-600 rounded-2xl text-white px-2 py-1"
                                        onClick={() => handleDelete(item.code)}
                                    >
                                        Eliminar
                                    </button>
                                </td>
                            </tr> 
                            }
                        )}
                    </tbody>
                </table>
        }
    </>
    )
}