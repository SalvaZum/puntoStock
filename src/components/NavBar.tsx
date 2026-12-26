import { logout } from "../services/firebase.ts"
import { NavLink } from "react-router-dom"

export function NavBar(){
    return(
        <nav className="flex bg-blue-950 saturate-40 px-3 py-4">
            <h1 className="text-lg font-semibold text-white">Punto Stock</h1>
            
            <div className="mx-auto ">
                <NavLink 
                    to='/dashboard' 
                    className={({ isActive }) => `text-white px-2 mx-1 ${isActive ? ' bg-blue-500/60 rounded-2xl' : ''}`} 
                    end
                >Inicio</NavLink>
                <NavLink 
                    to='/dashboard/moves' 
                    className={({ isActive }) => `text-white px-2 mx-1 ${isActive ? ' bg-blue-500/60 rounded-2xl' : ''}`} 
                    end
                >Movimientos</NavLink>
            </div>

            <button className="border border-red-300 rounded-2xl px-3 text-red-300 hover:bg-red-300 hover:text-red-600 " type="button" onClick={async()=>await logout()}>Salir ➔</button>
        </nav>
    )
}