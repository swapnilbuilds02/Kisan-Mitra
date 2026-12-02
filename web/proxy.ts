import { NextRequest, NextResponse } from "next/server";

const ACCESS = "km_access";
const REFRESH = "km_refresh";

export function proxy(request: NextRequest) {
  const hasSession = Boolean(request.cookies.get(ACCESS) || request.cookies.get(REFRESH));
  if (!hasSession) {
    const login = new URL("/login", request.url);
    return NextResponse.redirect(login);
  }
  const response = NextResponse.next();
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "no-referrer");
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export const config = {
  matcher: ["/admin/:path*"],
};
