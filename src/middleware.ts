import createMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';

const intlMiddleware = createMiddleware({
  // A list of all locales that are supported
  locales: ['en', 'ar'],
 
  // Used when no locale matches
  defaultLocale: 'en'
});

export default function middleware(req: NextRequest) {
  // 1. Check for Admin Route
  const { pathname } = req.nextUrl;
  
  // Regex to match /en/admin or /ar/admin or just /admin
  const isAdminRoute = pathname.match(/^\/(en|ar)?\/?admin/);
  const isLoginRoute = pathname.match(/^\/(en|ar)?\/?admin\/login/);

  if (isAdminRoute && !isLoginRoute) {
    const adminSession = req.cookies.get('admin_session');
    if (!adminSession) {
      // Redirect to login, preserving locale if present
      const locale = pathname.split('/')[1] || 'en';
      // Ensure we don't double up on locale if it's already there
      const target = pathname.startsWith(`/${locale}`) 
        ? `/${locale}/admin/login` 
        : `/en/admin/login`;
        
      return NextResponse.redirect(new URL(target, req.url));
    }
  }

  // 2. Run Internationalization Middleware
  return intlMiddleware(req);
}
 
export const config = {
  // Match only internationalized pathnames
  matcher: ['/', '/(ar|en)/:path*', '/admin/:path*']
};