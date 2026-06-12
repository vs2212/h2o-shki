import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { WaveDecoration, SectionTitle } from '@/components/decorations'
import { connectToDatabase } from '@/lib/mongodb'
import type { Event } from '@/lib/models'
import { ArrowRight, Calendar, MapPin, Droplets } from 'lucide-react'

async function getEvents() {
  try {
    const { db } = await connectToDatabase()
    
    const upcomingEvents = await db
      .collection<Event>('events')
      .find({ isUpcoming: true })
      .sort({ date: 1 })
      .toArray()
    
    const pastEvents = await db
      .collection<Event>('events')
      .find({ isUpcoming: false })
      .sort({ date: -1 })
      .limit(6)
      .toArray()
    
    return { upcomingEvents, pastEvents }
  } catch {
    return { upcomingEvents: [], pastEvents: [] }
  }
}

export default async function EventsPage() {
  const { upcomingEvents, pastEvents } = await getEvents()

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Droplets className="h-4 w-4" />
              Мероприятия
            </div>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground text-balance">
              Мероприятия и события
            </h1>
            <p className="mt-6 text-lg text-muted-foreground text-pretty">
              Соревнования, мастер-классы, праздники и дни открытых дверей. 
              Следите за нашими мероприятиями и участвуйте в жизни центра.
            </p>
          </div>
        </div>
        <WaveDecoration className="absolute bottom-0 left-0 right-0 h-16" />
      </section>

      {/* Upcoming Events */}
      {upcomingEvents.length > 0 && (
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <SectionTitle 
              title="Ближайшие мероприятия" 
              subtitle="Не пропустите важные события нашего центра"
            />
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingEvents.map((event) => (
                <Link
                  key={event._id?.toString()}
                  href={`/events/${event.slug}`}
                  className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={event.image}
                      alt={event.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4 bg-primary text-primary-foreground text-sm font-medium px-3 py-1 rounded-full">
                      Скоро
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4 text-primary" />
                        {new Date(event.date).toLocaleDateString('ru-RU', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4 text-primary" />
                        {event.location}
                      </span>
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {event.title}
                    </h3>
                    <p className="mt-2 text-muted-foreground text-sm line-clamp-2">
                      {event.description}
                    </p>
                    <div className="mt-4 flex items-center text-primary text-sm font-medium">
                      Подробнее
                      <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Past Events */}
      {pastEvents.length > 0 && (
        <section className="py-16 md:py-24 bg-muted/50">
          <div className="container mx-auto px-4">
            <SectionTitle 
              title="Прошедшие мероприятия" 
              subtitle="Посмотрите, как прошли наши предыдущие события"
            />
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pastEvents.map((event) => (
                <Link
                  key={event._id?.toString()}
                  href={`/events/${event.slug}`}
                  className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300"
                >
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={event.image}
                      alt={event.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300 grayscale-[30%]"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
                      <Calendar className="h-4 w-4" />
                      {new Date(event.date).toLocaleDateString('ru-RU', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                      {event.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-balance">
            Хотите участвовать в мероприятиях?
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto text-pretty">
            Станьте частью нашего сообщества. Записывайтесь в наш центр и участвуйте 
            во всех соревнованиях и праздниках.
          </p>
          <div className="mt-8">
            <Button asChild size="lg" className="rounded-full px-8 bg-white text-primary hover:bg-white/90">
              <Link href="/feedback">
                Записаться в центр
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
