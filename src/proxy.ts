import { NextRequest, NextResponse } from "next/server";

const VISITOR_COOKIE = "visitor";

export function proxy(request: NextRequest) {
  const visitorId = request.cookies.get(VISITOR_COOKIE)?.value;

  if (!visitorId) {
    const newId = crypto.randomUUID();
    const response = NextResponse.next();
    response.cookies.set(VISITOR_COOKIE, newId, {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 365,
    });
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next|favicon.ico).*)"],
};
