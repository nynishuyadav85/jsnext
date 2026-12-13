"use client"

import { useRouter } from "next/navigation"

export default function OrderPlaced() {

    const route = useRouter()

    const handleClick = () => {
        console.log("clicked")
        route.push('/')
    }
    return (
        <>
            <h1>
                Order placed page
            </h1>
            <button onClick={handleClick}>Order placed</button>
        </>
    )
}