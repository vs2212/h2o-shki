import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { WaveDecoration, SectionTitle } from '@/components/decorations'
import { connectToDatabase } from '@/lib/mongodb'
import type { ScheduleItem, Direction } from '@/lib/models'
import { ArrowRight, Calendar, Clock, User, Droplets, MapPin } from 'lucide-react'

async function getSchedule() {
  try {
    const { db } = await connectToDatabase()
    
    const schedule = await db
      .collection<ScheduleItem>('schedule')
      .find({})
      .sort({ dayOfWeek: 1, startTime: 1 })
      .toArray()
    
    const directions = await db
      .collection<Direction>('directions')
      .find({ isActive: true })
      .toArray()
    
    return { schedule, directions }
  } catch {
    return { schedule: [], directions: [] }
  }
}

const dayNames = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье']
const shortDayNames = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']

export default async function SchedulePage() {
  const { schedule, directions } = await getSchedule()

  // Group schedule by day
  const scheduleByDay = dayNames.map((_, dayIndex) => ({
    day: dayNames[dayIndex],
    shortDay: shortDayNames[dayIndex],
    items: schedule.filter((item) => item.dayOfWeek === dayIndex),
  }))

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Droplets className="h-4 w-4" />
              Расписание
            </div>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground text-balance">
              Расписание занятий
            </h1>
            <p className="mt-6 text-lg text-muted-foreground text-pretty">
              Выберите удобное время для занятий. Мы работаем ежедневно с 8:00 до 21:00.
            </p>
          </div>
        </div>
        <WaveDecoration className="absolute bottom-0 left-0 right-0 h-16" />
      </section>

      {/* Schedule Table */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          {/* Desktop Schedule */}
          <div className="hidden lg:block overflow-x-auto">
            <div className="min-w-[1000px]">
              {/* Header */}
              <div className="grid grid-cols-8 gap-2 mb-4">
                <div className="p-4 bg-primary text-primary-foreground rounded-xl font-semibold">
                  Время
                </div>
                {shortDayNames.map((day, index) => (
                  <div
                    key={index}
                    className="p-4 bg-primary text-primary-foreground rounded-xl font-semibold text-center"
                  >
                    {day}
                  </div>
                ))}
              </div>
              
              {/* Time slots */}
              {['10:00', '12:00', '15:00', '16:00', '17:00', '18:00'].map((time) => (
                <div key={time} className="grid grid-cols-8 gap-2 mb-2">
                  <div className="p-4 bg-muted rounded-xl flex items-center justify-center font-medium text-sm">
                    {time}
                  </div>
                  {scheduleByDay.map((day, dayIndex) => {
                    const items = day.items.filter((item) => item.startTime === time)
                    return (
                      <div key={dayIndex} className="p-2">
                        {items.map((item, itemIndex) => (
                          <div
                            key={itemIndex}
                            className="bg-card border border-border rounded-xl p-3 text-xs hover:border-primary/50 hover:shadow-md transition-all"
                          >
                            <div className="font-semibold text-foreground line-clamp-1">
                              {item.directionName}
                            </div>
                            <div className="text-muted-foreground mt-1">
                              {item.startTime} - {item.endTime}
                            </div>
                            <div className="text-primary mt-1">{item.ageGroup}</div>
                          </div>
                        ))}
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Schedule */}
          <div className="lg:hidden space-y-6">
            {scheduleByDay.map((day, dayIndex) => (
              day.items.length > 0 && (
                <div key={dayIndex} className="bg-card rounded-2xl border border-border overflow-hidden">
                  <div className="bg-primary text-primary-foreground p-4 font-semibold flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    {day.day}
                  </div>
                  <div className="divide-y divide-border">
                    {day.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="font-semibold text-foreground">
                              {item.directionName}
                            </h3>
                            <div className="mt-2 space-y-1 text-sm text-muted-foreground">
                              <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4 text-primary" />
                                {item.startTime} - {item.endTime}
                              </div>
                              <div className="flex items-center gap-2">
                                <User className="h-4 w-4 text-primary" />
                                {item.trainer}
                              </div>
                              <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-primary" />
                                {item.pool}
                              </div>
                            </div>
                          </div>
                          <div className="shrink-0 bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-full">
                            {item.ageGroup}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            ))}
          </div>
        </div>
      </section>

      {/* Directions Filter */}
      <section className="py-16 md:py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <SectionTitle 
            title="Наши направления" 
            subtitle="Нажмите на направление, чтобы узнать подробнее"
          />
          
          <div className="flex flex-wrap justify-center gap-3">
            {directions.map((direction) => (
              <Link
                key={direction._id?.toString()}
                href={`/directions/${direction.slug}`}
                className="bg-card border border-border px-4 py-2 rounded-full text-sm font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
              >
                {direction.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-balance">
            Нашли подходящее время?
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto text-pretty">
            Запишитесь на пробное занятие прямо сейчас. Первое занятие бесплатно!
          </p>
          <div className="mt-8">
            <Button asChild size="lg" className="rounded-full px-8 bg-white text-primary hover:bg-white/90">
              <Link href="/feedback">
                Записаться на занятие
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
