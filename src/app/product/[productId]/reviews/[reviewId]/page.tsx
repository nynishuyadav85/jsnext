export default async function ReviewId({ params }: { params: Promise<{ productId: string, reviewId: string }> }) {

    const { productId, reviewId } = await params
    return (
        <h1>
            Review of product {productId}  review {reviewId}
        </h1>
    )
}