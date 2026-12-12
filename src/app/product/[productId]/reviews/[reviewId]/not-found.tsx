"use client"

import { usePathname } from "next/navigation"

export default async function NotFound() {

    const pathName = usePathname();
    const productId = pathName.split("/")[2];
    const reviewId = pathName.split("/")[4]

    return (
        <div>
            <h1>Custom Error</h1>
            <h2>Product {productId} is not avaliable for review {reviewId}</h2>
        </div>
    )
}