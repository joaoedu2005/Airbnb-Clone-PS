"use client";
import Link from "next/link"; 
import Image from "next/image";

export default function Header(){
    return(
    <header className="sticky top-0 z-30 bg-white bg-opacity-70 backdrop-blur-md shadow-md">
            <div className="max-w-7xl mx-auto p-4 flex items-center justify-between">
                
                <Link href="/" className="inline-flex items-center gap-2" aria-label="Página inicial do Airbnb">
                    <Image src="/AirBnB logo.png" alt="Logo Airbnb" width={102} height={80} priority ></Image>
                    <span className="sr-only">Airbnb</span>
                </Link>
            </div>
  
        </header>
    )
}   