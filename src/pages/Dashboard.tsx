import { NavBar } from "../components/NavBar.tsx"
import { Outlet } from "react-router-dom"
import { useGetProducts } from "../hooks/useProductActions.tsx"

export default function Dashboard(){
    useGetProducts()

    return(
        <>
            <NavBar />

            <main className="bg-gray-200 p-5 min-h-screen">
                <Outlet />
            </main>
        </>
    )
}