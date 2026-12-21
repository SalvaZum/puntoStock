import { useLoginAnimations } from "../animations/useLoginAnimations.tsx";
import { loginWithEmail } from "../firebase.tsx";

export function useFormLogin(){
    const { shake } = useLoginAnimations()
    // iniciar sesion
    const handleSubmit = async (event: React.SubmitEvent) => {
        event.preventDefault();

        const newForm = new FormData(event.target)
        const email = newForm.get('email')
        const password = newForm.get('password')
        if (!email || !password || typeof email !== 'string' || typeof password !== 'string'){ 
            shake()
            return
        }
        try {
            await loginWithEmail(email.trim(), password)
        }
        catch(err) {
            shake()
            console.error(err)
        }
    }

    return { handleSubmit }
}