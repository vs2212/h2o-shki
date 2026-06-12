import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { WaveDecoration, SectionTitle } from '@/components/decorations'
import { connectToDatabase } from '@/lib/mongodb'
import type { Direction, Event, NewsItem } from '@/lib/models'
import { ArrowRight, Users, Award, Calendar, Waves, Clock, MapPin } from 'lucide-react'

async function getData() {
  try {
    const { db } = await connectToDatabase()
    
    const directions = await db
      .collection<Direction>('directions')
      .find({ isActive: true })
      .sort({ order: 1 })
      .limit(6)
      .toArray()
    
    const events = await db
      .collection<Event>('events')
      .find({ isUpcoming: true })
      .sort({ date: 1 })
      .limit(3)
      .toArray()
    
    const news = await db
      .collection<NewsItem>('news')
      .find({ isPublished: true })
      .sort({ publishedAt: -1 })
      .limit(3)
      .toArray()
    
    return { directions, events, news }
  } catch {
    return { directions: [], events: [], news: [] }
  }
}

export default async function HomePage() {
  const { directions, events, news } = await getData()

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-16 md:py-24">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-32 h-32 bg-primary/15 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/3 w-28 h-28 bg-secondary/15 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-40 h-40 bg-accent/15 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                Прививаем детям{' '}
                <span className="text-accent">любовь</span> к{' '}
                <span className="text-secondary">спорту</span>
              </h1>
              <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 text-pretty">
                H2O&apos;шки — детский спортивный центр, где каждый ребенок найдет свое направление. 
                Более 10 направлений, современные методики, квалифицированные тренеры и комфортные условия.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button asChild size="lg" className="rounded-full px-8 bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Link href="/feedback">
                    Записаться на пробное занятие
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-full px-8 border-primary text-primary hover:bg-primary/10">
                  <Link href="/directions">Все направления</Link>
                </Button>
              </div>
            </div>
            
            <div className="relative hidden lg:block">
              <div className="relative aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/25 via-secondary/20 to-accent/25 rounded-[3rem] rotate-6" />
                <div className="absolute inset-0 bg-card rounded-[3rem] shadow-2xl overflow-hidden">
                  <Image
                    src="/images/hero-swimming.png"
                    alt="Дети плавают в бассейне"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <WaveDecoration className="absolute bottom-0 left-0 right-0 h-16" />
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Users, value: '500+', label: 'Учеников', bg: 'bg-primary/10', iconColor: 'text-primary' },
              { icon: Award, value: '10', label: 'Направлений', bg: 'bg-secondary/10', iconColor: 'text-secondary' },
              { icon: Calendar, value: '8', label: 'Лет опыта', bg: 'bg-accent/10', iconColor: 'text-accent' },
              { icon: Waves, value: '3', label: 'Бассейна', bg: 'bg-primary/10', iconColor: 'text-primary' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className={`inline-flex items-center justify-center w-12 h-12 ${stat.bg} rounded-xl mb-3`}>
                  <stat.icon className={`h-6 w-6 ${stat.iconColor}`} />
                </div>
                <div className="font-heading text-3xl font-bold text-foreground">{stat.value}</div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Directions Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <SectionTitle 
            title="Направления обучения" 
            subtitle="Выберите программу, которая подходит именно вашему ребенку"
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {directions.map((direction) => (
              <Link
                key={direction._id?.toString()}
                href={`/directions/${direction.slug}`}
                className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={direction.image}
                    alt={direction.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full">
                    {direction.ageRange}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {direction.name}
                  </h3>
                  <p className="mt-2 text-muted-foreground text-sm line-clamp-2">
                    {direction.shortDescription}
                  </p>
                  <div className="mt-4 flex items-center text-primary text-sm font-medium">
                    Подробнее
                    <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="text-center mt-10">
            <Button asChild variant="outline" size="lg" className="rounded-full px-8 border-primary text-primary hover:bg-primary/10">
              <Link href="/directions">
                Все направления
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Events Section */}
      {events.length > 0 && (
        <section className="py-16 md:py-24 bg-muted/50">
          <div className="container mx-auto px-4">
            <SectionTitle 
              title="Ближайшие мероприятия" 
              subtitle="Соревнования, мастер-классы и праздники для наших учеников"
            />
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((event) => (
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
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {new Date(event.date).toLocaleDateString('ru-RU', {
                          day: 'numeric',
                          month: 'long',
                        })}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {event.location}
                      </span>
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {event.title}
                    </h3>
                    <p className="mt-2 text-muted-foreground text-sm line-clamp-2">
                      {event.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
            
            <div className="text-center mt-10">
              <Button asChild variant="outline" size="lg" className="rounded-full px-8 border-primary text-primary hover:bg-primary/10">
                <Link href="/events">
                  Все мероприятия
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* News Section */}
      {news.length > 0 && (
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <SectionTitle 
              title="Новости центра" 
              subtitle="Следите за последними событиями и обновлениями"
            />
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {news.map((item) => (
                <Link
                  key={item._id?.toString()}
                  href={`/news/${item.slug}`}
                  className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300"
                >
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
                      <Clock className="h-4 w-4" />
                      {new Date(item.publishedAt).toLocaleDateString('ru-RU', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-muted-foreground text-sm line-clamp-2">
                      {item.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
            
            <div className="text-center mt-10">
              <Button asChild variant="outline" size="lg" className="rounded-full px-8 border-primary text-primary hover:bg-primary/10">
                <Link href="/news">
                  Все новости
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 relative text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-balance">
            Готовы начать?
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto text-pretty">
            Запишитесь на пробное занятие и познакомьтесь с нашим центром. 
            Мы поможем подобрать программу, идеально подходящую вашему ребенку.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="rounded-full px-8 bg-white text-primary hover:bg-white/90">
              <Link href="/feedback">
                Записаться на пробное
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full px-8 border-white text-white hover:bg-white/10">
              <Link href="/contacts">Контакты</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}