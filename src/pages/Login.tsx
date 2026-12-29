import { useId } from "react";
import { useLoginAnimations } from "../animations/useLoginAnimations.tsx";
import { useFormLogin } from "../services/useFormLogin.tsx";
import { Footer } from "../components/Footer.tsx";

export default function Login(){
    const { scope, shake } = useLoginAnimations();
    const { handleSubmit, isLoading } = useFormLogin({ shake })
    // input id's
    const firstId = useId()
    const secondId = useId()

    return (
        <>
            <main ref={scope} className="h-screen flex flex-col md:flex-row">
                <section className="md:w-1/2 w-full h-full flex flex-col items-center justify-center bg-indigo-950 saturate-40 ">
                    <div className="w-10/12">
                        <h1 className="text-blue-400 font-semibold tracking-wide">Punto Stock</h1>
                        <h2 className="text-white text-5xl font-semibold my-2">Tu negocio, en orden <span className="block">y a la vista</span></h2>
                        <p className="text-gray-400">Cargá mercadería, registrá ventas y sabé cuánta plata hay en caja, en efectivo y en digital, sin papeles ni planillas.</p>
                    </div>
                </section>
                <section className="md:w-1/2 w-full h-full flex flex-col items-center justify-center bg-gray-100">
                    <h3 className="font-semibold text-3xl tracking-wider">Iniciar sesión</h3>
                    <form onSubmit={handleSubmit} className='m-5 p-5 w-2/3'>
                        <div className='flex flex-col gap-2 my-3'>
                            <label className="text-sm font-semibold" htmlFor={firstId}>Email</label>
                            <input className="border border-gray-400 rounded-2xl bg-white p-2" required name='email' type="text" id={firstId} placeholder='ex@gmail.com' />
                        </div>

                        <div className='flex flex-col gap-2 my-3'>
                            <label className="text-sm font-semibold" htmlFor={secondId}>Password</label>
                            <input className="border border-gray-400 rounded-2xl bg-white p-2" required name='password' type="password" id={secondId} placeholder='mypassword' />
                        </div>
                        <button 
                            type="submit" 
                            disabled={isLoading}
                            className={`${isLoading ? 'opacity-50 bg-blue-400' : 'bg-blue-600'} rounded-2xl p-3 my-2 text-white font-semibold w-full`}
                        >
                            { isLoading ? 'Iniciando...' : 'Iniciar ➔' }
                        </button>
                    </form>
                </section>
            </main>

            <Footer />
        </>
    )
}