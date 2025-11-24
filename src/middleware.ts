//this file runs before the actual request is made and check for
//auth or some parameters and the based on results it sends req or redirects 

import {NextResponse} from 'next/server'
import { NextRequest } from 'next/server'

export async function middleware(request:NextRequest){
    const path = request.nextUrl.pathname

    const isPublicPath = path === '/login' || path === '/signup' || path==='/verifyemail' || path==='/emailcheck' || path==='/forgotpassword'

    const token = request.cookies.get('token')?.value || ''

    if(isPublicPath && token){
        return NextResponse.redirect(new URL('/',request.nextUrl))
    }
    if(!isPublicPath && !token){
        return NextResponse.redirect(new URL('/login',request.nextUrl))
    }
}


//matching part on what route we want to match or run middleware
export const config = {
    matcher: [
        '/',
        '/profile',
        '/login',
        '/signup',
        '/verifyemail',
        '/emailcheck',
        '/forgotpassword'
    ]
}