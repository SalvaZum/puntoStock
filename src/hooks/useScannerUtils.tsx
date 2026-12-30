import { useState, useRef, useCallback } from "react";
import { toast } from "sonner";

const FUENTES = [
    { nombre: "Open Food Facts", url: "https://world.openfoodfacts.org" },
    { nombre: "Open Products Facts", url: "https://world.openproductsfacts.org" },
]

export function useScannUtils({ setInput }: { setInput: React.Dispatch<React.SetStateAction<string>> }) {
    const [scan, setScan] = useState<boolean>(false)
    const inputRef = useRef<HTMLInputElement>(null);
    const nameRef = useRef<HTMLInputElement>(null);
    
    const setValueCodeInput = (code: string)=>{
        const input = inputRef.current
        if (!input) return

        input.value = code
        setInput(code)
    }
    const setValueNameInput = (name: string) => {
        const nameInput = nameRef.current;
        if (!nameInput) return;
        
        nameInput.value = name;
    };

    const fetchProductsByCode = useCallback(async (code: string) => {
        setScan(false);
        setValueCodeInput(code);
        setValueNameInput("");

        const codeValue = inputRef.current?.value?.trim();
        if (!codeValue) return;

        let productName: string | null = null;
        let hadNetworkOrServerError = false;

        for (const fuente of FUENTES) {
            try {
                const res = await fetch(`${fuente.url}/api/v3/product/${encodeURIComponent(codeValue)}`);

                if (res.status === 404) continue;
                if (!res.ok) {
                    hadNetworkOrServerError = true;
                    continue;
                }

                const data = await res.json();
                const name = (data.product.product_name_es || data.product.product_name).trim();

                if (name) {
                    productName = name;
                    break;
                }
            } catch (err) {
                hadNetworkOrServerError = true;
                console.error("Error", err);
            }
        }

        if (productName) {
            setValueNameInput(productName);
            return productName;
        }

        if (hadNetworkOrServerError) {
            toast.error("Error al buscar el producto, intente más tarde.");
        } else {
            toast.error("Nombre de producto no encontrado.");
        }

        return null;
    }, []);

    return { scan, setScan, fetchProductsByCode, inputRef, nameRef }
}
