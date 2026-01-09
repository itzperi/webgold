import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(req: NextRequest) {
  const res = NextResponse.next()
  const supabase = createMiddlewareClient({ req, res })

  const {
    data: { session },
  } = await supabase.auth.getSession()

  const { pathname } = req.nextUrl

  // Public routes that don't require authentication
  const publicRoutes = ['/', '/about', '/services', '/contact', '/login']
  const isPublicRoute = publicRoutes.some(route => pathname === route || pathname.startsWith(route + '/'))

  // Office staff routes
  const officeRoutes = ['/office']
  const isOfficeRoute = officeRoutes.some(route => pathname.startsWith(route))

  // Admin routes
  const adminRoutes = ['/admin']
  const isAdminRoute = adminRoutes.some(route => pathname.startsWith(route))

  // If accessing protected route without session, redirect to login
  if (!isPublicRoute && !session) {
    const redirectUrl = req.nextUrl.clone()
    redirectUrl.pathname = '/login'
    redirectUrl.searchParams.set('redirect', pathname)
    return NextResponse.redirect(redirectUrl)
  }

  // If accessing login page with session, redirect based on role
  if (pathname === '/login' && session) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('user_id', session.user.id)
      .single()

    if (profile) {
      if (profile.role === 'admin') {
        return NextResponse.redirect(new URL('/admin/dashboard', req.url))
      } else if (profile.role === 'staff') {
        return NextResponse.redirect(new URL('/office/dashboard', req.url))
      }
    }
  }

  // Check role-based access
  if (session) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('role, staff_metadata(staff_type)')
      .eq('user_id', session.user.id)
      .single()

    if (profile) {
      // Admin can access everything
      if (profile.role === 'admin') {
        return res
      }

      // Office staff can only access office routes
      if (profile.role === 'staff' && isOfficeRoute) {
        return res
      }

      // Block office staff from admin routes
      if (profile.role === 'staff' && isAdminRoute) {
        return NextResponse.redirect(new URL('/office/dashboard', req.url))
      }

      // Block customers from staff/admin routes
      if (profile.role === 'customer' && (isOfficeRoute || isAdminRoute)) {
        return NextResponse.redirect(new URL('/', req.url))
      }
    }
  }

  return res
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
}

