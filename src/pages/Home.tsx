import { ListProducts } from "../components/ListProducts";
import { ProductForm } from "../components/ProductForm";

export function Home(){
    return (
        <>
            <ProductForm />
            <ListProducts />
        </>
    )
}
