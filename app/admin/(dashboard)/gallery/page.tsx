'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Plus, Pencil, Trash2, Image as ImageIcon } from 'lucide-react'

interface GalleryAlbum {
  _id: string
  title: string
  slug: string
  description: string
  coverImage: string
  photos: { url: string; caption: string }[]
  isActive: boolean
}

export default function GalleryAdminPage() {
  const [albums, setAlbums] = useState<GalleryAlbum[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState<Partial<GalleryAlbum>>({})
  const [showForm, setShowForm] = useState(false)
  const [photosText, setPhotosText] = useState('')

  useEffect(() => {
    fetchAlbums()
  }, [])

  async function fetchAlbums() {
    try {
      const res = await fetch('/api/admin/gallery')
      const data = await res.json()
      setAlbums(data)
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    try {
      // Parse photos from text (one URL per line)
      const photos = photosText
        .split('\n')
        .filter(line => line.trim())
        .map(url => ({ url: url.trim(), caption: '' }))

      const dataToSend = { ...formData, photos }

      if (editingId) {
        await fetch('/api/admin/gallery', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...dataToSend, _id: editingId }),
        })
      } else {
        await fetch('/api/admin/gallery', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(dataToSend),
        })
      }
      setShowForm(false)
      setEditingId(null)
      setFormData({})
      setPhotosText('')
      fetchAlbums()
    } catch (error) {
      console.error('Error:', error)
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Удалить альбом?')) return
    try {
      await fetch(`/api/admin/gallery?id=${id}`, { method: 'DELETE' })
      fetchAlbums()
    } catch (error) {
      console.error('Error:', error)
    }
  }

  function startEdit(album: GalleryAlbum) {
    setEditingId(album._id)
    setFormData(album)
    setPhotosText(album.photos?.map(p => p.url).join('\n') || '')
    setShowForm(true)
  }

  function startCreate() {
    setEditingId(null)
    setFormData({ isActive: true, photos: [] })
    setPhotosText('')
    setShowForm(true)
  }

  if (loading) {
    return <div className="p-6">Загрузка...</div>
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Галерея</h1>
        <Button onClick={startCreate}>
          <Plus className="w-4 h-4 mr-2" />
          Добавить альбом
        </Button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">
              {editingId ? 'Редактировать' : 'Создать'} альбом
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Название</label>
                <input
                  type="text"
                  value={formData.title || ''}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-background"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Slug (URL)</label>
                <input
                  type="text"
                  value={formData.slug || ''}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-background"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Описание</label>
                <textarea
                  value={formData.description || ''}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-background h-24"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">URL обложки</label>
                <input
                  type="text"
                  value={formData.coverImage || ''}
                  onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-background"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Фотографии (по одному URL на строку)
                </label>
                <textarea
                  value={photosText}
                  onChange={(e) => setPhotosText(e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg bg-background h-32 font-mono text-sm"
                  placeholder="https://example.com/photo1.jpg&#10;https://example.com/photo2.jpg"
                />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={formData.isActive ?? true}
                  onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  className="rounded"
                />
                <label htmlFor="isActive" className="text-sm">Активно</label>
              </div>
              <div className="flex gap-2 pt-4">
                <Button type="submit">Сохранить</Button>
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                  Отмена
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {albums.map((album) => (
          <div key={album._id} className="bg-card rounded-xl shadow-sm overflow-hidden">
            <div className="aspect-video bg-muted relative">
              {album.coverImage ? (
                <img
                  src={album.coverImage}
                  alt={album.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <ImageIcon className="w-12 h-12 text-muted-foreground" />
                </div>
              )}
              <div className="absolute top-2 right-2">
                <span className={`px-2 py-1 rounded-full text-xs ${
                  album.isActive 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {album.isActive ? 'Активно' : 'Скрыто'}
                </span>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-semibold mb-1">{album.title}</h3>
              <p className="text-sm text-muted-foreground mb-3">
                {album.photos?.length || 0} фото
              </p>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => startEdit(album)}>
                  <Pencil className="w-4 h-4 mr-1" />
                  Изменить
                </Button>
                <Button size="sm" variant="outline" onClick={() => handleDelete(album._id)}>
                  <Trash2 className="w-4 h-4 text-destructive" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {albums.length === 0 && (
        <div className="bg-card rounded-xl p-8 text-center text-muted-foreground">
          Нет альбомов. Добавьте первый альбом.
        </div>
      )}
    </div>
  )
}
