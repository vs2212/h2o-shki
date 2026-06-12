'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { ArrowLeft, ArrowRight, X, ChevronLeft, ChevronRight } from 'lucide-react'
interface GalleryViewerPhoto {
  _id?: string
  url: string
  caption: string
  order: number
}

interface GalleryViewerProps {
  title: string
  description: string
  photos: GalleryViewerPhoto[]
}

export function GalleryViewer({ title, description, photos }: GalleryViewerProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const openLightbox = (index: number) => setSelectedIndex(index)
  const closeLightbox = () => setSelectedIndex(null)
  
  const goToPrev = () => {
    if (selectedIndex !== null) {
      setSelectedIndex(selectedIndex === 0 ? photos.length - 1 : selectedIndex - 1)
    }
  }
  
  const goToNext = () => {
    if (selectedIndex !== null) {
      setSelectedIndex(selectedIndex === photos.length - 1 ? 0 : selectedIndex + 1)
    }
  }

  return (
    <>
      {/* Header */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Все альбомы
          </Link>
          
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
            {title}
          </h1>
          <p className="mt-2 text-muted-foreground">
            {description}
          </p>
        </div>
      </section>

      {/* Photos Grid */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {photos.map((photo, index) => (
              <button
                key={photo._id || index}
                onClick={() => openLightbox(index)}
                className="group relative aspect-square rounded-xl overflow-hidden bg-muted cursor-pointer"
              >
                <Image
                  src={photo.url}
                  alt={photo.caption || `Фото ${index + 1}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white/70 hover:text-white p-2"
            aria-label="Close"
          >
            <X className="h-8 w-8" />
          </button>
          
          <button
            onClick={goToPrev}
            className="absolute left-4 text-white/70 hover:text-white p-2"
            aria-label="Previous"
          >
            <ChevronLeft className="h-10 w-10" />
          </button>
          
          <button
            onClick={goToNext}
            className="absolute right-4 text-white/70 hover:text-white p-2"
            aria-label="Next"
          >
            <ChevronRight className="h-10 w-10" />
          </button>
          
          <div className="relative max-w-5xl max-h-[80vh] mx-4">
            <Image
              src={photos[selectedIndex].url}
              alt={photos[selectedIndex].caption || `Фото ${selectedIndex + 1}`}
              width={1200}
              height={800}
              className="object-contain max-h-[80vh]"
            />
            {photos[selectedIndex].caption && (
              <p className="text-center text-white/80 mt-4">
                {photos[selectedIndex].caption}
              </p>
            )}
          </div>
          
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/70 text-sm">
            {selectedIndex + 1} / {photos.length}
          </div>
        </div>
      )}
    </>
  )
}
