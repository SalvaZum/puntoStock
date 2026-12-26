import { useLocation, useNavigate } from "react-router-dom";
import { loginWithEmail } from "./firebase.ts";
import { toast } from "sonner";

export function useFormLogin({ shake }:{ shake: ()=>void }){
    const navigate = useNavigate()
    const from = useLocation().state?.from?.pathname || "/dashboard";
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
            await loginWithEmail(email.trim(), password)
            navigate(from, { replace: true });
        }
        catch(err) {
            shake()
            toast.error('Error en las credenciales')
            console.error(err)
        }
    }

    return { handleSubmit }
}