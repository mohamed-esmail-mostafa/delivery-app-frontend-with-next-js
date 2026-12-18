
import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
    const session =
        request.cookies.get("__Secure-better-auth.session_token")?.value ??
        request.cookies.get("better-auth.session_token")?.value;

    const loginUrl = new URL("/auth/login", request.url);

    if (!session) {
        loginUrl.searchParams.set(
            "callbackUrl",
            request.nextUrl.pathname
        );

        return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        "/dashboard/:path*",
        "/admin/:path*",
    ],
};
