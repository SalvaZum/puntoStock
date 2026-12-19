import { useId } from "react";
import { loginWithEmail } from "../firebase.tsx";

export function Login(){
    const firstId = useId()
    const secondId = useId()
    // iniciar sesion
    const handleSubmit = async (event: React.SubmitEvent) => {
        event.preventDefault();

        const newForm = new FormData(event.target)
        const email = newForm.get('email')
        const password = newForm.get('password')
        if (typeof email !== 'string' || typeof password !== 'string') return
        if (!email || !password) return

        try {
            await loginWithEmail(email.trim(), password)
        }
        catch(err) {
            console.error(err)
        }
    }

    return (
        <>
            <main className="flex justify-center">
                <form onSubmit={handleSubmit} className='m-5 p-5 flex flex-col gap-5 max-w-1/2 items-center bg-slate-200'>
                    <div className='flex gap-4'>
                    <label htmlFor={firstId}>Email</label>
                    <input required name='email' type="text" id={firstId} placeholder='ex@gmail.com' />
                    </div>

                    <div className='flex gap-4'>
                    <label htmlFor={secondId}>Password</label>
                    <input required name='password' type="password" id={secondId} placeholder='mypassword' />
                    </div>

                    <button type="submit">Iniciar sesion</button>
                </form>
            </main>
        </>
    )
}