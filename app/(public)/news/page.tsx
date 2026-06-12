import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { WaveDecoration, SectionTitle } from '@/components/decorations'
import { connectToDatabase } from '@/lib/mongodb'
import type { NewsItem } from '@/lib/models'
import { ArrowRight, Clock, Droplets } from 'lucide-react'

async function getNews() {
  try {
    const { db } = await connectToDatabase()
    const news = await db
      .collection<NewsItem>('news')
      .find({ isPublished: true })
      .sort({ publishedAt: -1 })
      .toArray()
    return news
  } catch {
    return []
  }
}

export default async function NewsPage() {
  const news = await getNews()

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Droplets className="h-4 w-4" />
              Новости
            </div>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground text-balance">
              Новости центра
            </h1>
            <p className="mt-6 text-lg text-muted-foreground text-pretty">
              Следите за последними событиями, достижениями наших учеников 
              и обновлениями центра.
            </p>
          </div>
        </div>
        <WaveDecoration className="absolute bottom-0 left-0 right-0 h-16" />
      </section>

      {/* News Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          {news.length > 0 ? (
            <>
              {/* Featured News */}
              {news[0] && (
                <Link
                  href={`/news/${news[0].slug}`}
                  className="group block mb-12"
                >
                  <div className="bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300">
                    <div className="grid md:grid-cols-2 gap-0">
                      <div className="relative h-64 md:h-auto overflow-hidden">
                        <Image
                          src={news[0].image}
                          alt={news[0].title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-8 flex flex-col justify-center">
                        <div className="flex items-center gap-1 text-sm text-muted-foreground mb-4">
                          <Clock className="h-4 w-4" />
                          {new Date(news[0].publishedAt).toLocaleDateString('ru-RU', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                          })}
                        </div>
                        <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                          {news[0].title}
                        </h2>
                        <p className="mt-4 text-muted-foreground line-clamp-3">
                          {news[0].excerpt}
                        </p>
                        <div className="mt-6 flex items-center text-primary font-medium">
                          Читать далее
                          <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              )}

              {/* Other News */}
              {news.length > 1 && (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {news.slice(1).map((item) => (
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
                        <div className="mt-4 flex items-center text-primary text-sm font-medium">
                          Читать далее
                          <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Новостей пока нет</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-balance">
            Хотите быть в курсе новостей?
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto text-pretty">
            Присоединяйтесь к нам в социальных сетях и следите за всеми обновлениями.
          </p>
          <div className="mt-8">
            <Button asChild size="lg" className="rounded-full px-8 bg-white text-primary hover:bg-white/90">
              <Link href="/contacts">
                Наши контакты
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
