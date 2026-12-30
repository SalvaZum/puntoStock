import { useProductActions } from "../hooks/useProductActions.tsx";
import { useFiltersProduct } from "../hooks/useFilterProducts";
import { usePagination } from "../hooks/usePagination.tsx";
import type { Product } from "../types";
import { NavigationButtons } from "./NavigationButtons.tsx";
import { ProductsAnalitycsCard } from "./ProductsAnalitycsCard.tsx";
import { useScannUtils } from "../hooks/useScannerUtils.tsx";
import { IconScanner } from "../assets/svg.tsx";
import { Scanner } from "./Scanner.tsx";

export function ListProducts(){
    const { listOfProducts, handleDelete, handleSubStock, handleSumStock, copyCode } = useProductActions()    
    const { input, setInput, sortedProduct, filterProducts, setSort } = useFiltersProduct({ listOfProducts })
    const { scan, setScan, fetchProductsByCode, inputRef } = useScannUtils({ setInput })
    const { objectArraySliced: products, isFirst, isLast, currentPage, setCurrentPage } = usePagination<Product>({ objectArray: sortedProduct })

    return (
    <>
        <ProductsAnalitycsCard products={sortedProduct} />

        <section className="flex flex-col gap-4 p-4 sm:p-5 my-2 bg-white border border-gray-300 rounded-2xl">
            <div className="flex flex-col md:flex-row gap-3 md:gap-5 justify-between md:items-center">
                <div className="text-gray-700">
                    <p className="text-xl font-bold text-gray-900">Tu stock</p>
                    <p>{listOfProducts.length} productos</p>
                </div>

                <NavigationButtons isFirst={isFirst} isLast={isLast} currentPage={currentPage} setCurrentPage={setCurrentPage} />

                <div className="flex flex-row gap-2 items-end">
                    <input
                        ref={inputRef}
                        onChange={filterProducts}
                        value={input}
                        className="w-full px-3 py-1.5 border border-gray-400 rounded-2xl"
                        type="text"
                        placeholder="Busca un producto por nombre o código..."
                    />
                    <button 
                        type="button" 
                        className="bg-blue-200 flex gap-2 px-3 py-2 h-fit w-fit md:w-fit rounded-2xl text-blue-600 font-bold"
                        onClick={()=>setScan(!scan)}
                    >
                        <IconScanner  />
                        Escanear
                    </button>
                </div>
            </div>

            {sortedProduct.length === 0 ? (
                <p className="text-center py-6 text-gray-600">
                    No hay productos aún o no concuerdan con los filtros
                </p>
            ) : (
                <>
                <div className="flex flex-col gap-3 md:hidden">
                    {products.map((item) => {
                    const isLowStock = item.stock <= 5;
                    return (
                        <article
                            key={item.code}
                            className={`rounded-xl border p-3.5 flex flex-col gap-2.5 cursor-pointer ${
                                isLowStock
                                ? "border-red-300 bg-red-100/80 text-red-900"
                                : "border-gray-200 bg-gray-50/60"
                            }`}
                        >
                        <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                                <p className="font-semibold wrap-break-words">{item.name}</p>
                                <button
                                    type="button"
                                    onClick={copyCode(item.code)}
                                    className="font-mono text-gray-600 underline decoration-dotted mt-0.5"
                                    title="Copiar código"
                                >
                                    {item.code}
                                </button>
                            </div>
                            <div className="text-right shrink-0">
                                <p className="font-semibold">${item.price}</p>
                                <p className={isLowStock ? "text-red-700 font-bold" : "text-gray-600"}>
                                    Stock: {item.stock}
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-2 pt-1">
                            <button
                                type="button"
                                className="bg-blue-600 hover:bg-blue-700 rounded-xl text-white py-1.5 font-medium"
                                onClick={handleSumStock(item.code)}
                            >
                            Agregar
                            </button>
                            <button
                                type="button"
                                className="bg-blue-600 hover:bg-blue-700 rounded-xl text-white py-1.5 font-medium"
                                onClick={handleSubStock(item.code)}
                            >
                            Quitar
                            </button>
                            <button
                                type="button"
                                className="bg-red-600 hover:bg-red-700 rounded-xl text-white py-1.5 font-medium"
                                onClick={handleDelete(item.code)}
                            >
                            Eliminar
                            </button>
                        </div>
                        </article>
                    );
                    })}
                </div>

                <div className="hidden md:block w-full rounded-xl border border-gray-200">
                    <table className="w-full table-fixed border-collapse">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-200">
                            <th
                                className="w-[26%] text-gray-500 font-medium py-2.5 px-2 cursor-pointer select-none"
                                onClick={() => setSort("NAME")}
                            >
                                Nombre
                            </th>
                            <th
                                className="w-[18%] text-gray-500 font-medium py-2.5 px-2 cursor-pointer select-none"
                                onClick={() => setSort("CODE")}
                            >
                                Código
                            </th>
                            <th
                                className="w-[12%] text-gray-500 font-medium py-2.5 px-2 cursor-pointer select-none"
                                onClick={() => setSort("PRICE")}
                            >
                                Precio
                            </th>
                            <th
                                className="w-[30%] text-gray-500 font-medium py-2.5 px-2 cursor-pointer select-none"
                                onClick={() => setSort("STOCK")}
                            >
                                Stock
                            </th>
                            <th className="w-[14%] text-gray-500 font-medium py-2.5 px-2">
                                Acciones
                            </th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((item) => {
                            const isLowStock = item.stock <= 5;
                            const rowClass = isLowStock
                                ? "text-red-700 font-semibold bg-red-100/80"
                                : "hover:bg-gray-50";

                            return (
                                <tr
                                    key={item.code}
                                    className={`${rowClass} border-b border-gray-200 last:border-b-0`}
                                >
                                <td className="py-2.5 px-2 text-center wrap-break-words">{item.name}</td>
                                <td
                                    className="py-2.5 px-2 text-center font-mono truncate cursor-pointer underline decoration-dotted"
                                    title={item.code}
                                    onClick={copyCode(item.code)}
                                >
                                    {item.code}
                                </td>
                                <td className="py-2.5 px-2 text-center whitespace-nowrap">
                                    ${item.price}
                                </td>
                                <td className="py-2.5 px-2 *:mx-2 text-center whitespace-nowrap">
                                    <span>
                                        {item.stock}
                                    </span>
                                    <button
                                        type="button"
                                        className="bg-blue-200 hover:bg-blue-300 rounded-lg w-fit text-blue-600 font-bold px-2.5 py-1"
                                        onClick={handleSumStock(item.code)}
                                    >
                                        +
                                    </button>
                                    <button
                                        type="button"
                                        className="bg-blue-200 hover:bg-blue-300 rounded-lg w-fit text-blue-600 font-bold px-2.5 py-1"
                                        onClick={handleSubStock(item.code)}
                                    >
                                        -
                                    </button>
                                </td>
                                <td className="py-2.5 px-2">
                                    <button
                                        type="button"
                                        className="bg-red-600 hover:bg-red-700 rounded-2xl text-white px-2.5 py-1"
                                        onClick={handleDelete(item.code)}
                                    >
                                        Eliminar
                                    </button>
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
        {scan && (
            <Scanner setScan={setScan} onScan={fetchProductsByCode} />
        )}
    </>
    )
}