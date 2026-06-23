import { redirect } from 'next/navigation'

// Root redirect — middleware handles auth, this just points to the main section
export default function Home() {
  redirect('/dashboard')
}
