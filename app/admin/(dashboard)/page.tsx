import { connectToDatabase } from '@/lib/mongodb'
import { Compass, Calendar, Newspaper, MessageSquare, Users, Images } from 'lucide-react'

async function getStats() {
  try {
    const { db } = await connectToDatabase()
    
    const [
      directionsCount,
      eventsCount,
      newsCount,
      feedbackCount,
      newFeedbackCount,
      galleryCount,
    ] = await Promise.all([
      db.collection('directions').countDocuments({ isActive: true }),
      db.collection('events').countDocuments({}),
      db.collection('news').countDocuments({ isPublished: true }),
      db.collection('feedback').countDocuments({}),
      db.collection('feedback').countDocuments({ status: 'new' }),
      db.collection('gallery').countDocuments({}),
    ])
    
    return {
      directionsCount,
      eventsCount,
      newsCount,
      feedbackCount,
      newFeedbackCount,
      galleryCount,
    }
  } catch {
    return {
      directionsCount: 0,
      eventsCount: 0,
      newsCount: 0,
      feedbackCount: 0,
      newFeedbackCount: 0,
      galleryCount: 0,
    }
  }
}

export default async function AdminDashboard() {
  const stats = await getStats()

  const cards = [
    { 
      title: 'Направления', 
      value: stats.directionsCount, 
      icon: Compass,
      href: '/admin/directions',
      color: 'text-blue-500',
      bg: 'bg-blue-500/10',
    },
    { 
      title: 'Мероприятия', 
      value: stats.eventsCount, 
      icon: Calendar,
      href: '/admin/events',
      color: 'text-green-500',
      bg: 'bg-green-500/10',
    },
    { 
      title: 'Новости', 
      value: stats.newsCount, 
      icon: Newspaper,
      href: '/admin/news',
      color: 'text-orange-500',
      bg: 'bg-orange-500/10',
    },
    { 
      title: 'Альбомы', 
      value: stats.galleryCount, 
      icon: Images,
      href: '/admin/gallery',
      color: 'text-purple-500',
      bg: 'bg-purple-500/10',
    },
    { 
      title: 'Всего заявок', 
      value: stats.feedbackCount, 
      icon: Users,
      href: '/admin/feedback',
      color: 'text-cyan-500',
      bg: 'bg-cyan-500/10',
    },
    { 
      title: 'Новые заявки', 
      value: stats.newFeedbackCount, 
      icon: MessageSquare,
      href: '/admin/feedback',
      color: 'text-red-500',
      bg: 'bg-red-500/10',
    },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-heading text-3xl font-bold text-foreground">
          Панель управления
        </h1>
        <p className="text-muted-foreground mt-1">
          Добро пожаловать в админ-панель H2O&apos;шки
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card) => (
          <a
            key={card.title}
            href={card.href}
            className="bg-card rounded-xl border border-border p-6 hover:border-primary/50 hover:shadow-lg transition-all"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">{card.title}</p>
                <p className="font-heading text-3xl font-bold text-foreground mt-1">
                  {card.value}
                </p>
              </div>
              <div className={`w-12 h-12 ${card.bg} rounded-xl flex items-center justify-center`}>
                <card.icon className={`h-6 w-6 ${card.color}`} />
              </div>
            </div>
          </a>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mt-8">
        <h2 className="font-heading text-xl font-semibold text-foreground mb-4">
          Быстрые действия
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Добавить направление', href: '/admin/directions/new' },
            { label: 'Создать мероприятие', href: '/admin/events/new' },
            { label: 'Написать новость', href: '/admin/news/new' },
            { label: 'Добавить альбом', href: '/admin/gallery/new' },
          ].map((action) => (
            <a
              key={action.label}
              href={action.href}
              className="bg-muted/50 rounded-lg px-4 py-3 text-sm font-medium text-foreground hover:bg-muted transition-colors text-center"
            >
              {action.label}
            </a>
          ))}
        </div>
      </div>

      {/* Info */}
      <div className="mt-8 p-4 bg-primary/5 rounded-xl border border-primary/20">
        <p className="text-sm text-foreground">
          <strong>Подсказка:</strong> Для инициализации базы данных с тестовыми данными, 
          откройте <code className="bg-muted px-1 rounded">/api/seed</code> в браузере.
        </p>
      </div>
    </div>
  )
}
