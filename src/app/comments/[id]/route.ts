import { comments } from "../data"

export async function GET(req: Request, {params}: {params : Promise<{id: string}>}){
    const commentId = (await params).id
    
    const comment = comments.find((comment) => comment.id === parseInt(commentId))
    return  Response.json(comment)
}