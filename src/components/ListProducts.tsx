import { useProductActions } from "../hooks/useProductActions.tsx";
import { useFiltersProduct } from "../hooks/useFilterProducts";
import { usePagination } from "../hooks/usePagination.tsx";
import type { Product } from "../types";

export function ListProducts(){
    const { listOfProducts, handleDelete, handleSubStock, handleSumStock } = useProductActions()
    const { input, sortedProduct, filterProducts, setSort } = useFiltersProduct({ listOfProducts })
    const { objectArraySliced: products, isFirst, isLast, setCurrentPage } = usePagination<Product>({ objectArray: sortedProduct })

    return (
    <>
        <section className="flex flex-col gap-4 p-5 my-2 bg-white border border-gray-300 rounded-2xl">
            <div className="flex justify-between items-center">
                <div className="text-sm text-gray-700">
                    <p className="text-xl font-bold">Tu stock</p>
                    <p>{listOfProducts.length} productos</p>
                </div>
                <div>
                    <button className={`${isFirst ? 'opacity-50' : ''} bg-blue-600 rounded-2xl text-white px-2 mx-1`} disabled={isFirst}  type="button" onClick={()=>setCurrentPage(prev=>prev-1)}>Atras</button>
                    <button className={`${isLast ? 'opacity-50' : ''} bg-blue-600 rounded-2xl text-white px-2 mx-1`} disabled={isLast}  type="button" onClick={()=>setCurrentPage(prev=>prev+1)}>Adelante</button>
                </div>
                <input onChange={filterProducts} value={input} className="w-80 px-2 border border-gray-400 rounded-2xl" type="text" placeholder="Busca un producto por nombre o código..." />
            </div>
            {
                sortedProduct.length === 0 ?
                    <p className="text-center">No hay productos aun o no concuerdan con los filtros</p> :
                    <table className="w-full">
                        <colgroup>
                            <col className="w-[24%]" />
                            <col className="w-[14%]" />
                            <col className="w-[12%]" />
                            <col className="w-[10%]" />
                            <col className="w-[40%]" />
                        </colgroup>
                        <thead>
                            <tr>
                                <th className="text-gray-500 font-medium" onClick={()=>setSort('NAME')}>Nombre</th>
                                <th className="text-gray-500 font-medium" onClick={()=>setSort('CODE')}>Código</th>
                                <th className="text-gray-500 font-medium" onClick={()=>setSort('PRICE')}>Precio</th>
                                <th className="text-gray-500 font-medium" onClick={()=>setSort('STOCK')}>Stock</th>
                                <th className="text-gray-500 font-medium">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map(item => {
                                const classList = item.stock <= 5 ? 'text-red-600 font-bold bg-red-200' : ''

                                return <tr key={item.code} className={`${classList} border-b border-gray-300 *:text-center *:py-2`}>
                                    <td>{item.name}</td>
                                    <td>{item.code.slice(0,10)}</td>
                                    <td>${item.price}</td>
                                    <td>{item.stock}</td>
                                    <td className="*:mx-3">
                                        <button
                                            type="button"
                                            className="bg-blue-600 rounded-2xl text-white px-2"
                                            onClick={() => handleSumStock(item.code)}
                                        >
                                            Agregar
                                        </button>
                                        <button
                                            type="button"
                                            className="bg-blue-600 rounded-2xl text-white px-2"
                                            onClick={() => handleSubStock(item.code)}
                                        >
                                            Quitar
                                        </button>
                                        <button 
                                            type="button"
                                            className="bg-red-600 rounded-2xl text-white px-2"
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
        </section>
    </>
    )
}