"use client"
import Camera from "@/shared/components/Camera";
import ManImage from "@/shared/components/ManImage";
import Mogged from "@/shared/components/Mogged";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {
    const [mogged, setMogged] = useState<null | number>(null)
    const [manNumber, setManNumber] = useState(0)
    const router = useRouter()

    function moggEnemy() {
        setMogged(1)
        setTimeout(() => {
            setManNumber(prev => prev + 1)
            setMogged(null)
        }, 1000)
    }

    function getMogged() {
        setMogged(0)
        setTimeout(() => {
            router.push("/")
        }, 1000)
    }

    return (
        <main className="flex h-screen">
            <div 
            className="relative flex-1 aspect-square overflow-hidden"
            onClick={moggEnemy}
            >
                <Camera className="w-full h-full object-cover flex justify-center items-center hover:scale-110 transition-all" />
                {
                    mogged == 0 &&
                    <Mogged />
                }
            </div>
            <div 
            className="relative flex-1 aspect-square overflow-hidden"
            onClick={getMogged}
            >
                <ManImage className="w-full h-full object-cover hover:scale-110 transition-all" manNumber={manNumber} />
                {
                    mogged == 1 &&
                    <Mogged />
                }
            </div>
        </main>
    );
}