import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { WaveDecoration } from '@/components/decorations'
import { connectToDatabase } from '@/lib/mongodb'
import type { Direction, ScheduleItem } from '@/lib/models'
import { ArrowLeft, ArrowRight, Calendar, Clock, Check, Users } from 'lucide-react'

async function getDirection(slug: string) {
  try {
    const { db } = await connectToDatabase()
    const direction = await db
      .collection<Direction>('directions')
      .findOne({ slug, isActive: true })
    
    if (!direction) return null

    const scheduleItems = await db
      .collection<ScheduleItem>('schedule')
      .find({ directionId: direction._id })
      .toArray()

    return { direction, scheduleItems }
  } catch {
    return null
  }
}

const dayNames = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье']

export default async function DirectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const data = await getDirection(slug)
  
  if (!data) {
    notFound()
  }

  const { direction, scheduleItems } = data

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container mx-auto px-4">
          <Link
            href="/directions"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Все направления
          </Link>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
                <Users className="h-4 w-4" />
                {direction.ageRange}
              </div>
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground text-balance">
                {direction.name}
              </h1>
              <p className="mt-6 text-lg text-muted-foreground text-pretty">
                {direction.fullDescription}
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="rounded-full px-8 bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Link href="/feedback">
                    Записаться
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-full px-8 border-primary text-primary hover:bg-primary/10">
                  <Link href="/schedule">Расписание</Link>
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src={direction.image}
                  alt={direction.name}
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

      {/* Benefits Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-3xl font-bold text-foreground text-center mb-12">
            Преимущества программы
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {direction.benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-card p-6 rounded-2xl border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300 text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4">
                  <Check className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  {benefit}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      {scheduleItems.length > 0 && (
        <section className="py-16 md:py-24 bg-muted/50">
          <div className="container mx-auto px-4">
            <h2 className="font-heading text-3xl font-bold text-foreground text-center mb-12">
              Расписание занятий
            </h2>
            
            <div className="max-w-3xl mx-auto">
              <div className="bg-card rounded-2xl border border-border overflow-hidden">
                <div className="grid grid-cols-4 gap-4 p-4 bg-muted/50 border-b border-border font-medium text-sm">
                  <div>День</div>
                  <div>Время</div>
                  <div>Группа</div>
                  <div>Тренер</div>
                </div>
                {scheduleItems.map((item, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-4 gap-4 p-4 border-b border-border last:border-0 text-sm"
                  >
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-primary shrink-0" />
                      <span className="text-foreground">{dayNames[item.dayOfWeek]}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-primary shrink-0" />
                      <span className="text-muted-foreground">{item.startTime} - {item.endTime}</span>
                    </div>
                    <div className="text-muted-foreground">{item.ageGroup}</div>
                    <div className="text-muted-foreground">{item.trainer}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-balance">
            Готовы начать?
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto text-pretty">
            Запишитесь на пробное занятие и познакомьтесь с нашими тренерами. 
            Первое занятие бесплатно!
          </p>
          <div className="mt-8">
            <Button asChild size="lg" className="rounded-full px-8 bg-white text-primary hover:bg-white/90">
              <Link href="/feedback">
                Записаться на пробное занятие
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
