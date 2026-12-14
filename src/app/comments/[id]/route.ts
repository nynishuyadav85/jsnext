import { comments } from "../data"

export async function GET(_req: Request, {params}: {params : Promise<{id: string}>}){
    const commentId = (await params).id
    
    const comment = comments.find((comment) => comment.id === parseInt(commentId))
    return  Response.json(comment)
}

export async function PATCH(req: Request, {params}: {params : Promise<{id: string}>}){
    const commentId = (await params).id
    const updatedComment = await req.json()
    const idx = comments.findIndex((comment) => comment.id === parseInt(commentId))
    comments[idx].comment = updatedComment
    return Response.json(comments[idx])
}

export async function DELETE(_req: Request, {params}: {params : Promise<{id: string}>}){
    const commentId = (await params).id
    const idx = comments.findIndex((comment) => comment.id === parseInt(commentId))
    const deletedComments = comments[idx]
    comments.splice(idx, 1);
    return Response.json(deletedComments)

}