import { NextRequest } from "next/server";
import { comments } from "./data";

export async function GET(request: NextRequest) {
   const searchparams =  request.nextUrl.searchParams
   const query = searchparams.get('query')
   const filteredComment = comments.find((comment) => query ? comment.comment.includes(query) : comments)
    return Response.json(filteredComment)
}

export async function POST(req:Request) {
    const comment = await req.json()
    const newComment = {
        id: comments.length + 1,
        comment: comment.comment
    }
    comments.push(newComment);
    return new Response(JSON.stringify(newComment), {
        headers: {'Content-Type': 'application/json'},
        status: 201
    })
}