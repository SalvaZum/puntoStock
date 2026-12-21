import { ListProducts } from "../components/ListProducts.tsx"
import { ProductForm } from "../components/ProductForm.tsx"
import { NavBar } from "../components/NavBar.tsx"
import { Footer } from "../components/Footer.tsx"
import { ListOfMoves } from "../components/ListMoves.tsx"

export function Dashboard(){

    return(
        <>
            <main className="bg-gray-200">
                <NavBar />
                <ProductForm />
                <ListProducts />
                <ListOfMoves />
            </main>
            <Footer />
        </>
    )
}