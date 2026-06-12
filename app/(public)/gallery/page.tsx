import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { WaveDecoration, SectionTitle } from '@/components/decorations'
import { connectToDatabase } from '@/lib/mongodb'
import type { GalleryAlbum } from '@/lib/models'
import { ArrowRight, Camera, Droplets, Images } from 'lucide-react'

async function getGallery() {
  try {
    const { db } = await connectToDatabase()
    const albums = await db
      .collection<GalleryAlbum>('gallery')
      .find({})
      .sort({ createdAt: -1 })
      .toArray()
    return albums
  } catch {
    return []
  }
}

export default async function GalleryPage() {
  const albums = await getGallery()

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Droplets className="h-4 w-4" />
              Галерея
            </div>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground text-balance">
              Фотогалерея
            </h1>
            <p className="mt-6 text-lg text-muted-foreground text-pretty">
              Загляните в жизнь нашего центра. Здесь вы найдете фотографии 
              с занятий, соревнований и праздничных мероприятий.
            </p>
          </div>
        </div>
        <WaveDecoration className="absolute bottom-0 left-0 right-0 h-16" />
      </section>

      {/* Albums Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          {albums.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {albums.map((album) => (
                <Link
                  key={album._id?.toString()}
                  href={`/gallery/${album.slug}`}
                  className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={album.coverImage}
                      alt={album.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <h3 className="font-heading text-xl font-semibold">
                        {album.title}
                      </h3>
                      <div className="flex items-center gap-2 mt-2 text-sm text-white/80">
                        <Images className="h-4 w-4" />
                        {album.photos.length} фото
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-muted-foreground text-sm line-clamp-2">
                      {album.description}
                    </p>
                    <div className="mt-3 flex items-center text-primary text-sm font-medium">
                      Открыть альбом
                      <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Camera className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Альбомов пока нет</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-balance">
            Хотите попасть в наш альбом?
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto text-pretty">
            Записывайтесь в наш центр и станьте частью дружной команды H2O&apos;шки!
          </p>
          <div className="mt-8">
            <Button asChild size="lg" className="rounded-full px-8 bg-white text-primary hover:bg-white/90">
              <Link href="/feedback">
                Записаться
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
