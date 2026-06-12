import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { DirectionCards } from '@/components/direction-cards'
import { WaveDecoration } from '@/components/decorations'
import { directionCards } from '@/lib/directions-data'
import { ArrowRight, Droplets } from 'lucide-react'

export default function DirectionsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Droplets className="h-4 w-4" />
              {directionCards.length} направлений
            </div>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground text-balance">
              Направления обучения
            </h1>
            <p className="mt-6 text-lg text-muted-foreground text-pretty">
              От плавания до единоборств и танцев — выберите программу, которая идеально
              подойдёт вашему ребёнку.
            </p>
          </div>
        </div>
        <WaveDecoration className="absolute bottom-0 left-0 right-0 h-16" />
      </section>

      {/* Directions Cards */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <DirectionCards directions={directionCards} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-balance">
            Не можете определиться?
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto text-pretty">
            Запишитесь на бесплатную консультацию. Наши специалисты помогут выбрать
            направление, которое идеально подойдёт вашему ребёнку.
          </p>
          <div className="mt-8">
            <Button asChild size="lg" className="rounded-full px-8 bg-white text-primary hover:bg-white/90">
              <Link href="/feedback">
                Получить консультацию
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
