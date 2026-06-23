import { NextRequest, NextResponse } from 'next/server'
import { getNewHireByEmail } from '@/lib/db'

export async function POST(req: NextRequest) {
  const { email } = await req.json()

  if (!email) {
    return NextResponse.json({ error: 'Email is required' }, { status: 400 })
  }

  const hire = await getNewHireByEmail(email)

  if (!hire) {
    return NextResponse.json(
      { error: 'No record found for this email. Please contact HR.' },
      { status: 404 }
    )
  }

  const res = NextResponse.json({ ok: true, name: hire.full_name })
  // Store the hire ID in the session cookie
  res.cookies.set('employee_session', hire.id, {
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24, // 24 hours
    path: '/',
  })
  return res
}
