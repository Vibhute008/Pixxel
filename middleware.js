import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export default clerkMiddleware(async (auth, req) => {
  const { userId, redirectToSignIn } = await auth();

  // Only redirect if the user is not logged in and trying to access protected routes
  if (!userId && (req.nextUrl.pathname.startsWith("/(main)/dashboard") || req.nextUrl.pathname.startsWith("/main/editor"))) {
    return redirectToSignIn();
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    "/main/dashboard/:path*",
    "/main/editor/:path*",
    "/api/:path*",
  ],
};
