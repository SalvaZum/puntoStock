import { useEffect, useRef } from "react";
import { BarcodeDetector } from "barcode-detector/ponyfill";
import { useScannUtils } from "../hooks/useScannerUtils";

export function Scanner() {
    const { setScan, fetchProductsByCode, } = useScannUtils()
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const detector = new BarcodeDetector({
            formats: ["ean_13", "ean_8", "upc_a", "upc_e", "code_128"],
        });
        let stream: MediaStream | undefined;
        let timer: number | undefined;
        let cancelled = false;

        async function scan() {
        try {
            const [result] = await detector.detect(videoRef.current!);
            if (cancelled) return;
            if (result) return fetchProductsByCode(result.rawValue); 
        } catch {
            // fotograma no disponible, se reintenta
        }
        if (!cancelled) timer = window.setTimeout(scan, 200);
        }

        async function start() {
        stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: "environment" },
        });
        if (cancelled) return stream.getTracks().forEach((t) => t.stop());
        videoRef.current!.srcObject = stream;
        await videoRef.current!.play();
        scan();
        }

        start().catch(console.error);

        return () => {
        cancelled = true;
        clearTimeout(timer);
        stream?.getTracks().forEach((t) => t.stop());
        };
    }, [fetchProductsByCode]);

    return(
        <>
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-[min(92vw,640px)] flex flex-col items-center gap-3">
                <video
                    ref={videoRef}
                    playsInline
                    muted
                    className="w-full max-h-[75vh] rounded-2xl object-cover bg-black"
                />
                <button
                    type="button"
                    className="bg-red-600 text-white px-4 py-2 rounded-2xl"
                    onClick={() => setScan(false)}
                >
                    Cerrar scanner
                </button>
            </div>
        </>
    );
}