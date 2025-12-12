import { NextRequest, NextResponse } from "next/server"
import { authOptions } from "./app/api/auth/[...nextauth]/route"
import { getServerSession } from "next-auth"

export default async function proxy(req: NextRequest) {
    
    const session = await getServerSession(authOptions)
    console.log(session);
    if (!session) return NextResponse.redirect(new URL('/login', req.url))

    return NextResponse.next()
    // This runs BEFORE accessing protected routes
    // If user is not logged in, NextAuth will block automatically.
}

// Protect specific routes
export const config = {
    matcher: ['/dashboard/:path*']
}