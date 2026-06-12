import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { AdminSidebar } from '@/components/admin/sidebar'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getSession()

  if (!session) {
    redirect('/admin/login')
  }

  return (
    <div className="min-h-screen bg-background flex">
      <AdminSidebar username={session.username} />
      <main className="flex-1 p-6 lg:p-8 lg:ml-64">
        {children}
      </main>
    </div>
  )
}
