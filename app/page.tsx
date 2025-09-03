import Link from "next/link";

export default function Home() {
    return (
        <main className="flex items-center justify-center h-screen">
            <Link className="bg-[#0f8731] py-5 flex justify-center items-center rounded-md w-50" href={"/mogg"}>Start</Link>
        </main>
    );
}
