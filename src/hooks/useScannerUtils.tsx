import { useState, useRef, useCallback } from "react";
import { toast } from "sonner";

const FUENTES = [
    { nombre: "Open Food Facts", url: "https://world.openfoodfacts.org" },
    { nombre: "Open Products Facts", url: "https://world.openproductsfacts.org" },
]

export function useScannUtils(){
    const [scan, setScan] = useState<boolean>(false)
    const inputRef = useRef<HTMLInputElement>(null);
    const nameRef = useRef<HTMLInputElement>(null);

    const setValueCodeInput = (code: string)=>{
        const input = inputRef.current
        if (!input) return

        input.value = code
    }
    const setValueNameInput = (name: string)=>{
        const nameInput = nameRef.current
        if (!nameInput) return 
        if (!name) return toast.error('No se encontro el nombre del producto.')

        nameInput.value = name
    }

    const fetchProductsByCode = useCallback((code: string) => {
        setScan(false)
        setValueCodeInput(code)
        setValueNameInput('')

        const codeValue = inputRef.current?.value
        if (!codeValue) return
        
        for (const fuente of FUENTES) {
            fetch(`${fuente.url}/api/v3/product/${encodeURIComponent(codeValue)}`)
            .then((res)=>{
                if (res.status === 404) return null
                if (!res.ok) return toast.error("Error en al buscar el prodcuto, intente más tarde.")

                return res.json()
            })
            .then((data)=>{
                if (!data?.product) return
                setValueNameInput(data.product.product_name_es || data.product.product_name || "")
            })
            .catch((err)=>( console.error('Error', err) ))
        }
    }, [])

    return { scan, setScan, fetchProductsByCode, inputRef, nameRef }
}