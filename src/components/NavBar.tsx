import { logout } from "../firebase.tsx"

export function NavBar(){
    return(
        <nav className="flex bg-blue-950 saturate-40 px-3 py-4">
            <h1 className="text-lg font-semibold text-white">Punto Stock</h1>
            <button className="ms-auto border border-red-300 rounded-2xl px-3 text-red-300 hover:bg-red-300 hover:text-red-600 " type="button" onClick={async()=>await logout()}>Salir ➔</button>
        </nav>
    )
}