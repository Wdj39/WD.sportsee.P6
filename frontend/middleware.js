import { NextResponse } from "next/server";

/** Routes nécessitant une authentification. */
const PROTECTED_ROUTES = ["/dashboard", "/profile", "/coach"];

export function middleware(request) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("token")?.value;

  const isProtected = PROTECTED_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(route + "/")
  );

  // Pas connecté + route protégée -> redirection vers /login
  if (isProtected && !token) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("from", pathname);
    return NextResponse.redirect(url);
  }

  // Déjà connecté + page de login -> on renvoie vers le dashboard
  if (pathname === "/login" && token) {
    const url = request.nextUrl.clone();
    url.pathname = "/dashboard";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

/** Le middleware ne s'exécute que sur ces routes. */
export const config = {
  matcher: ["/dashboard/:path*", "/profile/:path*", "/coach/:path*", "/login"],
};
