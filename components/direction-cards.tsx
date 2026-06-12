'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import type { DirectionCard } from '@/lib/directions-data'

interface DirectionCardsProps {
  directions: DirectionCard[]
}

export function DirectionCards({ directions }: DirectionCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {directions.map((direction, index) => (
        <article
          key={direction.slug}
          className="direction-card-enter group flex flex-col bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:-translate-y-1.5 hover:shadow-xl hover:border-primary/40 transition-all duration-300"
          style={{ animationDelay: `${index * 80}ms` }}
        >
          <div className="relative h-52 overflow-hidden bg-muted">
            <Image
              src={direction.image}
              alt={direction.imageAlt}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card/30 to-transparent" />
          </div>

          <div className="flex flex-1 flex-col p-6">
            <h3 className="font-heading text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
              {direction.name}
            </h3>
            <p className="mt-3 text-muted-foreground text-sm leading-relaxed flex-1">
              {direction.description}
            </p>
            <div className="mt-6">
              <Button
                asChild
                className="w-full rounded-full bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <Link href="/feedback">Записаться</Link>
              </Button>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}
