import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { WaveDecoration } from '@/components/decorations'
import { connectToDatabase } from '@/lib/mongodb'
import type { Event } from '@/lib/models'
import { ArrowLeft, ArrowRight, Calendar, MapPin, Clock } from 'lucide-react'

async function getEvent(slug: string) {
  try {
    const { db } = await connectToDatabase()
    const event = await db.collection<Event>('events').findOne({ slug })
    return event
  } catch {
    return null
  }
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const event = await getEvent(slug)
  
  if (!event) {
    notFound()
  }

  const eventDate = new Date(event.date)
  const isPast = eventDate < new Date()

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container mx-auto px-4">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Все мероприятия
          </Link>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              {!isPast && (
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
                  <Clock className="h-4 w-4" />
                  Скоро
                </div>
              )}
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground text-balance">
                {event.title}
              </h1>
              
              <div className="mt-6 flex flex-wrap items-center gap-6 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  <span>
                    {eventDate.toLocaleDateString('ru-RU', {
                      weekday: 'long',
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span>{event.location}</span>
                </div>
              </div>
              
              <p className="mt-6 text-lg text-muted-foreground text-pretty">
                {event.fullDescription}
              </p>
              
              {!isPast && (
                <div className="mt-8">
                  <Button asChild size="lg" className="rounded-full px-8 bg-primary hover:bg-primary/90 text-primary-foreground">
                    <Link href="/feedback">
                      Записаться на мероприятие
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </div>
              )}
            </div>
            
            <div className="relative">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
        <WaveDecoration className="absolute bottom-0 left-0 right-0 h-16" />
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-balance">
            {isPast ? 'Хотите участвовать в будущих мероприятиях?' : 'Не пропустите это событие!'}
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto text-pretty">
            {isPast 
              ? 'Записывайтесь в наш центр и будьте в курсе всех событий и соревнований.'
              : 'Запишитесь прямо сейчас и примите участие в нашем мероприятии.'}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="rounded-full px-8 bg-white text-primary hover:bg-white/90">
              <Link href="/feedback">
                Записаться
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full px-8 border-white text-white hover:bg-white/10">
              <Link href="/events">Все мероприятия</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
