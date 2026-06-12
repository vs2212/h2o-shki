import Link from 'next/link'
import { connectToDatabase } from '@/lib/mongodb'
import type { FeedbackRequest } from '@/lib/models'
import { Button } from '@/components/ui/button'
import { Phone, Mail, Calendar, User, MessageSquare, ArrowRight } from 'lucide-react'

async function getFeedback() {
  try {
    const { db } = await connectToDatabase()
    const feedback = await db
      .collection<FeedbackRequest>('feedback')
      .find({})
      .sort({ createdAt: -1 })
      .toArray()
    return feedback
  } catch {
    return []
  }
}

const statusLabels: Record<string, { label: string; color: string }> = {
  new: { label: 'Новая', color: 'bg-blue-500' },
  contacted: { label: 'Связались', color: 'bg-yellow-500' },
  enrolled: { label: 'Записан', color: 'bg-green-500' },
  rejected: { label: 'Отклонена', color: 'bg-red-500' },
}

export default async function AdminFeedbackPage() {
  const feedback = await getFeedback()

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-heading text-3xl font-bold text-foreground">
            Заявки
          </h1>
          <p className="text-muted-foreground mt-1">
            Управление заявками на запись
          </p>
        </div>
      </div>

      {feedback.length > 0 ? (
        <div className="space-y-4">
          {feedback.map((item) => {
            const status = statusLabels[item.status] || statusLabels.new
            
            return (
              <div
                key={item._id?.toString()}
                className="bg-card rounded-xl border border-border p-6 hover:border-primary/50 transition-colors"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className={`px-2 py-1 rounded text-xs font-medium text-white ${status.color}`}>
                        {status.label}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {new Date(item.createdAt).toLocaleDateString('ru-RU', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                    
                    <h3 className="font-semibold text-foreground text-lg mb-2">
                      {item.parentName}
                    </h3>
                    
                    <div className="grid sm:grid-cols-2 gap-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-primary" />
                        {item.childName}, {item.childAge} лет
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-primary" />
                        {item.phone}
                      </div>
                      {item.email && (
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4 text-primary" />
                          {item.email}
                        </div>
                      )}
                      {item.direction && (
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-primary" />
                          {item.direction}
                        </div>
                      )}
                    </div>
                    
                    {item.message && (
                      <div className="mt-3 flex items-start gap-2 text-sm text-muted-foreground">
                        <MessageSquare className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <span>{item.message}</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="shrink-0">
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/admin/feedback/${item._id?.toString()}`}>
                        Подробнее
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="text-center py-12 bg-card rounded-xl border border-border">
          <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">Заявок пока нет</p>
        </div>
      )}
    </div>
  )
}
