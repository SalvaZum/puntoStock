import { useEffect, useRef } from "react";
import { BarcodeDetector } from "barcode-detector/ponyfill";

export function Scanner({ setScan, onScan }: { setScan: (prev: boolean) => void, onScan: (codeValue: string) => void }) {
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const detector = new BarcodeDetector({
            formats: ["ean_13", "ean_8", "upc_a", "upc_e", "code_128"],
        });
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d")!;
        let stream: MediaStream | undefined;
        let timer: number | undefined;
        let cancelled = false;

        async function scan() {
            const video = videoRef.current;
            if (cancelled || !video) return;
            try {
                // analiza solo la franja central
                const w = Math.round(video.videoWidth * 0.8);
                const h = Math.round(video.videoHeight * 0.4);
                canvas.width = w;
                canvas.height = h;
                ctx.drawImage(
                    video,
                    (video.videoWidth - w) / 2, (video.videoHeight - h) / 2, w, h,
                    0, 0, w, h
                );
                const [result] = await detector.detect(canvas);
                if (cancelled) return;
                if (result) return onScan(result.rawValue);
            } catch (error) {
                console.warn(error); // se reintenta
            }
            if (!cancelled) timer = window.setTimeout(scan, 80);
        }

        async function start() {
            stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    facingMode: "environment",
                    width: { ideal: 1920 },
                    height: { ideal: 1080 },
                },
            });
            if (cancelled) return stream.getTracks().forEach((t) => t.stop());
            videoRef.current!.srcObject = stream;
            await videoRef.current!.play();

            const [track] = stream.getVideoTracks();
            track
                .applyConstraints({
                    advanced: [{ focusMode: "continuous" } as unknown as MediaTrackConstraintSet],
                })
                .catch(() => {}); // no todos los dispositivos lo permiten

            scan();
        }

        start().catch(console.error);

        return () => {
            cancelled = true;
            clearTimeout(timer);
            stream?.getTracks().forEach((t) => t.stop());
        };
    }, [onScan]);

    return (
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-[min(92vw,640px)] flex flex-col items-center gap-3">
            <div className="relative w-full">
                <video
                    ref={videoRef}
                    playsInline
                    muted
                    className="block w-full max-h-[75vh] rounded-2xl object-cover bg-black"
                />
                <div className="absolute left-[10%] top-[30%] w-[80%] h-[40%] border-2 border-red-600 rounded-lg pointer-events-none" />
            </div>
            <button
                type="button"
                className="bg-red-600 text-white px-4 py-2 rounded-2xl"
                onClick={() => setScan(false)}
            >
                Cerrar scanner
            </button>
        </div>
    );
}