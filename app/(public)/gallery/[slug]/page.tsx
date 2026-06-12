import { notFound } from 'next/navigation'
import { connectToDatabase } from '@/lib/mongodb'
import type { GalleryAlbum } from '@/lib/models'
import { GalleryViewer } from '@/components/gallery-viewer'

async function getAlbum(slug: string) {
  try {
    const { db } = await connectToDatabase()
    const album = await db.collection<GalleryAlbum>('gallery').findOne({ slug })
    return album
  } catch {
    return null
  }
}

export default async function GalleryAlbumPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const album = await getAlbum(slug)
  
  if (!album) {
    notFound()
  }

  // Convert ObjectId to string for client component
  const photos = album.photos.map((photo) => ({
    ...photo,
    _id: photo._id?.toString(),
  }))

  return (
    <GalleryViewer
      title={album.title}
      description={album.description}
      photos={photos}
    />
  )
}
