export default function ProductDetailsLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            {children}
            <h2 className="bg-green-500">Featured Products</h2>
        </>
    )
}