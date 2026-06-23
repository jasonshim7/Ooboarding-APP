import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const { email, password } = await req.json()

  const validEmail = process.env.AUTH_EMAIL ?? 'admin@hr.com'
  const validPassword = process.env.AUTH_PASSWORD ?? 'admin123'

  if (email !== validEmail || password !== validPassword) {
    return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 })
  }

  const res = NextResponse.json({ ok: true })
  res.cookies.set('hr_session', '1', {
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: '/',
  })
  return res
}
