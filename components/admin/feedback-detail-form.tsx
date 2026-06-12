'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Save, Loader2 } from 'lucide-react'

interface FeedbackFormProps {
  feedback: {
    _id: string
    parentName: string
    childName: string
    childAge: number
    phone: string
    email: string
    direction: string
    message: string
    status: string
    adminNotes: string
    createdAt: string
  }
}

const statusOptions = [
  { value: 'new', label: 'Новая' },
  { value: 'contacted', label: 'Связались' },
  { value: 'enrolled', label: 'Записан' },
  { value: 'rejected', label: 'Отклонена' },
]

export function FeedbackDetailForm({ feedback }: FeedbackFormProps) {
  const router = useRouter()
  const [status, setStatus] = useState(feedback.status)
  const [adminNotes, setAdminNotes] = useState(feedback.adminNotes)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch(`/api/admin/feedback/${feedback._id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, adminNotes }),
      })

      if (response.ok) {
        router.push('/admin/feedback')
        router.refresh()
      }
    } catch (error) {
      console.error('Error updating feedback:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div>
      <div className="mb-8">
        <Link
          href="/admin/feedback"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Назад к заявкам
        </Link>
        <h1 className="font-heading text-3xl font-bold text-foreground">
          Заявка от {feedback.parentName}
        </h1>
        <p className="text-muted-foreground mt-1">
          {new Date(feedback.createdAt).toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          })}
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Info */}
        <div className="bg-card rounded-xl border border-border p-6">
          <h2 className="font-semibold text-foreground mb-4">Информация о заявке</h2>
          <dl className="space-y-4">
            <div>
              <dt className="text-sm text-muted-foreground">Родитель</dt>
              <dd className="text-foreground font-medium">{feedback.parentName}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Ребенок</dt>
              <dd className="text-foreground font-medium">{feedback.childName}, {feedback.childAge} лет</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Телефон</dt>
              <dd className="text-foreground font-medium">
                <a href={`tel:${feedback.phone}`} className="text-primary hover:underline">
                  {feedback.phone}
                </a>
              </dd>
            </div>
            {feedback.email && (
              <div>
                <dt className="text-sm text-muted-foreground">Email</dt>
                <dd className="text-foreground font-medium">
                  <a href={`mailto:${feedback.email}`} className="text-primary hover:underline">
                    {feedback.email}
                  </a>
                </dd>
              </div>
            )}
            {feedback.direction && (
              <div>
                <dt className="text-sm text-muted-foreground">Направление</dt>
                <dd className="text-foreground font-medium">{feedback.direction}</dd>
              </div>
            )}
            {feedback.message && (
              <div>
                <dt className="text-sm text-muted-foreground">Сообщение</dt>
                <dd className="text-foreground">{feedback.message}</dd>
              </div>
            )}
          </dl>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-card rounded-xl border border-border p-6">
          <h2 className="font-semibold text-foreground mb-4">Управление заявкой</h2>
          
          <div className="space-y-4">
            <div>
              <label htmlFor="status" className="block text-sm font-medium text-foreground mb-2">
                Статус
              </label>
              <select
                id="status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
              >
                {statusOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="adminNotes" className="block text-sm font-medium text-foreground mb-2">
                Заметки администратора
              </label>
              <textarea
                id="adminNotes"
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors resize-none"
                placeholder="Внутренние заметки..."
              />
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Сохранение...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Сохранить изменения
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
