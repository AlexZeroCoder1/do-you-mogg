"use client"

import { HTMLAttributes, useEffect, useRef, useState } from "react"

type CameraProps = HTMLAttributes<HTMLDivElement>

export default function Camera({className}: CameraProps) {
    const videoRef = useRef<HTMLVideoElement | null>(null)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const initCamera = async () => {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: true,
                    audio: false, // можно включить если нужен звук
                })

                if (videoRef.current) {
                    videoRef.current.srcObject = stream
                }
            } catch (err) {
                setError("Не удалось получить доступ к камере: " + (err as Error).message)
            }
        }

        initCamera()

        // остановка камеры при уходе со страницы
        return () => {
            if (videoRef.current?.srcObject) {
                const tracks = (videoRef.current.srcObject as MediaStream).getTracks()
                tracks.forEach(track => track.stop())
            }
        }
    }, [])

    return (
        <div className={className + " relative w-full h-full"}>
            {error && <p className="text-red-500">{error}</p>}
            <video
                ref={videoRef}
                autoPlay
                playsInline
                className="w-full h-full object-cover -scale-x-100"
            />
        </div>
    )
}