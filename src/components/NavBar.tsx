import { logout } from "../services/firebase.ts"
import { NavLink } from "react-router-dom"

export function NavBar(){
    return(
        <nav className="flex flex-col md:flex-row bg-blue-950 saturate-40 px-3 py-4">
            <div className="flex gap-3 items-center justify-center md:justify-baseline mb-5 md:mb-0">
                <div className="flex gap-2 items-center justify-center md:justify-baseline" >
                    <img src="/puntoStockLogo.svg" alt="logo" className="w-10 h-10"/>
                    <h1 className="text-lg font-semibold text-white">Punto Stock</h1>
                </div>
                <button className="block md:hidden border border-red-300 rounded-2xl px-3 text-red-300 hover:bg-red-300 hover:text-red-600 " type="button" onClick={async()=>await logout()}>Salir ➔</button>
            </div>
            <div className="mx-auto flex items-center">
                <NavLink 
                    to='/dashboard' 
                    className={({ isActive }) => `text-white px-4 py-1 mx-1 ${isActive ? ' bg-blue-500/60 rounded-2xl' : ''}`} 
                    end
                >
                    Inicio
                </NavLink>
                <NavLink 
                    to='/dashboard/products' 
                    className={({ isActive }) => `text-white px-4 py-1 mx-1 ${isActive ? ' bg-blue-500/60 rounded-2xl' : ''}`} 
                    end
                >
                    Productos
                </NavLink>
                <NavLink 
                    to='/dashboard/moves' 
                    className={({ isActive }) => `text-white px-4 py-1 mx-1 ${isActive ? ' bg-blue-500/60 rounded-2xl' : ''}`} 
                    end
                >
                    Movimientos
                </NavLink>
            </div>

            <button className="hidden md:block border border-red-300 rounded-2xl px-3 text-red-300 hover:bg-red-300 hover:text-red-600 " type="button" onClick={async()=>await logout()}>Salir ➔</button>
        </nav>
    )
}