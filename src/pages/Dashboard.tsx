import { NavBar } from "../components/NavBar.tsx"
import { Outlet } from "react-router-dom"

export default function Dashboard(){
    return(
        <>
            <NavBar />

            <main className="bg-gray-200 p-5 min-h-screen">
                <Outlet />
            </main>
        </>
    )
}