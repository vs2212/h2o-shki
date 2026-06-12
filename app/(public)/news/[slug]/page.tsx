import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { WaveDecoration } from '@/components/decorations'
import { connectToDatabase } from '@/lib/mongodb'
import type { NewsItem } from '@/lib/models'
import { ArrowLeft, ArrowRight, Clock, Share2 } from 'lucide-react'

async function getNewsItem(slug: string) {
  try {
    const { db } = await connectToDatabase()
    const newsItem = await db.collection<NewsItem>('news').findOne({ slug, isPublished: true })
    return newsItem
  } catch {
    return null
  }
}

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const newsItem = await getNewsItem(slug)
  
  if (!newsItem) {
    notFound()
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Link
              href="/news"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6"
            >
              <ArrowLeft className="h-4 w-4" />
              Все новости
            </Link>
            
            <div className="flex items-center gap-1 text-sm text-muted-foreground mb-4">
              <Clock className="h-4 w-4" />
              {new Date(newsItem.publishedAt).toLocaleDateString('ru-RU', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </div>
            
            <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
              {newsItem.title}
            </h1>
            
            <p className="mt-6 text-lg text-muted-foreground text-pretty">
              {newsItem.excerpt}
            </p>
          </div>
        </div>
        <WaveDecoration className="absolute bottom-0 left-0 right-0 h-16" />
      </section>

      {/* Content */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="relative aspect-video rounded-2xl overflow-hidden mb-8 shadow-lg">
              <Image
                src={newsItem.image}
                alt={newsItem.title}
                fill
                className="object-cover"
                priority
              />
            </div>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-foreground leading-relaxed whitespace-pre-wrap">
                {newsItem.content}
              </p>
            </div>
            
            {/* Share */}
            <div className="mt-8 pt-8 border-t border-border flex items-center justify-between">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Share2 className="h-5 w-5" />
                <span className="text-sm">Поделиться</span>
              </div>
              <Link
                href="/news"
                className="text-primary text-sm font-medium hover:underline flex items-center gap-1"
              >
                Другие новости
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-balance">
            Хотите узнать больше?
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto text-pretty">
            Посетите наш центр и познакомьтесь с нами лично. 
            Мы всегда рады новым ученикам!
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="rounded-full px-8 bg-white text-primary hover:bg-white/90">
              <Link href="/feedback">
                Записаться на занятие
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
