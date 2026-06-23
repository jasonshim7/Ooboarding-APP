import { NextResponse, type NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const hrSession = request.cookies.get('hr_session')
  const employeeSession = request.cookies.get('employee_session')

  // ── Employee area (/employee/*) ────────────────────────────────
  if (pathname.startsWith('/employee')) {
    // Login page: redirect away if already logged in
    if (pathname === '/employee/login') {
      if (employeeSession || hrSession) {
        return NextResponse.redirect(new URL('/employee/portal', request.url))
      }
      return NextResponse.next()
    }
    // All other /employee/* pages require an employee or HR session
    if (!employeeSession && !hrSession) {
      return NextResponse.redirect(new URL('/employee/login', request.url))
    }
    return NextResponse.next()
  }

  // ── API routes are handled by their own route handlers ────────
  if (pathname.startsWith('/api/')) return NextResponse.next()

  // ── HR area ───────────────────────────────────────────────────
  if (pathname === '/login') {
    return hrSession
      ? NextResponse.redirect(new URL('/dashboard', request.url))
      : NextResponse.next()
  }

  // All remaining pages require an HR session
  if (!hrSession) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
}
