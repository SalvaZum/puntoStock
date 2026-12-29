import { useLocation, useNavigate } from "react-router-dom";
import { loginWithEmail } from "./firebase.ts";
import { toast } from "sonner";
import { useState } from "react";

export function useFormLogin({ shake }:{ shake: ()=>void }){
    const navigate = useNavigate()
    const from = useLocation().state?.from?.pathname || "/dashboard";

    const [isLoading, setIsLoading] = useState<boolean>(false)
    // iniciar sesion
    const handleSubmit = async (event: React.SubmitEvent) => {
        event.preventDefault();

        const newForm = new FormData(event.target)
        const email = String(newForm.get('email')).trim()
        const password = String(newForm.get('password')).trim()
        if (!email || !password || typeof email !== 'string' || typeof password !== 'string'){ 
            shake()
            toast.error('Usuario o constraseña incorrecta')
            return
        }
        try {
            setIsLoading(true)
            await loginWithEmail(email.trim(), password)
            navigate(from, { replace: true });
        }
        catch(err) {
            shake()
            toast.error('Error en las credenciales')
            console.error(err)
        }
        finally{
            setIsLoading(false)
        }
    }

    return { handleSubmit, isLoading }
}