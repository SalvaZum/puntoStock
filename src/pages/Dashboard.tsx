import { ListProducts } from "../components/ListProducts.tsx"
import { ProductForm } from "../components/ProductForm.tsx"
import { logout } from "../firebase.tsx"
import { useProductActions } from "../hooks/productActions.tsx"
import { useRecordActions } from "../hooks/recordActions.tsx"
import { ListOfMoves } from "../components/ListMoves.tsx"

export function Dashboard(){
    // custom hook to connect UI with Redux
    const { productSelected, handleSubmit, handleDelete, listOfProducts, handleSumStock, handleSubStock } = useProductActions()
    const { listOfMoves } = useRecordActions()

    return(
        <>
            <main className="m-2 p-2">
                <button type="button" onClick={async()=>await logout()}>Cerrar sesion</button>
                <h1 className="text-3xl font-bold">Bienvenido a Punto Stock</h1>

                <section className="flex my-5">
                    <ProductForm handleSubmit={handleSubmit} />
                    
                    {productSelected && (
                        <div className="w-1/2">
                            <p>Nombre: {productSelected.name}</p>
                            <p>Codigo: {productSelected.code}</p>
                            <p>Precio: {productSelected.price}</p>
                            <p>Stock: {productSelected.stock}</p>
                        </div>
                    )}
                </section>

                <section className="flex flex-col gap-4 my-5">
                    <p className="text-xl font-bold">Lista de productos</p>
                    <ListProducts 
                        handleDelete={handleDelete}
                        listOfProducts={listOfProducts} 
                        handleSumStock={handleSumStock}
                        handleSubStock={handleSubStock} 
                    />
                </section>

                <section>
                    <p className="text-xl font-bold">Lista de movimientos</p>
                    <ListOfMoves listOfMoves={listOfMoves} />
                </section>
            </main>
        </>
    )
}