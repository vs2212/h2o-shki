'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Plus, Pencil, Trash2, GripVertical } from 'lucide-react'

interface Direction {
  _id: string
  title: string
  slug: string
  description: string
  shortDescription: string
  ageRange: string
  image: string
  order: number
  isActive: boolean
}

export default function DirectionsAdminPage() {
  const [directions, setDirections] = useState<Direction[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState<Partial<Direction>>({})
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    fetchDirections()
  }, [])

  async function fetchDirections() {
    try {
      const res = await fetch('/api/admin/directions')
      const data = await res.json()
      setDirections(data)
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    try {
      if (editingId) {
        await fetch('/api/admin/directions', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...formData, _id: editingId }),
        })
      } else {
        await fetch('/api/admin/directions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        })
      }
      setShowForm(false)
      setEditingId(null)
      setFormData({})
      fetchDirections()
    } catch (error) {
      console.error('Error:', error)
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Удалить направление?')) return
    try {
      await fetch(`/api/admin/directions?id=${id}`, { method: 'DELETE' })
      fetchDirections()
    } catch (error) {
      console.error('Error:', error)
    }
  }

  function startEdit(direction: Direction) {
    setEditingId(direction._id)
    setFormData(direction)
    setShowForm(true)
  }

  function startCreate() {
    setEditingId(null)
    setFormData({ isActive: true, order: directions.length })
    setShowForm(true)
  }

  if (loading) {
    return <div className="p-6">Загрузка...</div>
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Направления</h1>
        <Button onClick={startCreate}>
          <Plus className="w-4 h-4 mr-2" />
          Добавить
        </Button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">
              {editingId ? 'Редактировать' : 'Создать'} направление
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
                <label className="block text-sm font-medium mb-1">Краткое описание</label>
                <input
                  type="text"
                  value={formData.shortDescription || ''}
                  onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-background"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Полное описание</label>
                <textarea
                  value={formData.description || ''}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-background h-32"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Возраст</label>
                <input
                  type="text"
                  value={formData.ageRange || ''}
                  onChange={(e) => setFormData({ ...formData, ageRange: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-background"
                  placeholder="например: 3-7 лет"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">URL изображения</label>
                <input
                  type="text"
                  value={formData.image || ''}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-background"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Порядок</label>
                <input
                  type="number"
                  value={formData.order || 0}
                  onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border rounded-lg bg-background"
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

      <div className="bg-card rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium">#</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Название</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Возраст</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Статус</th>
              <th className="px-4 py-3 text-right text-sm font-medium">Действия</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {directions.map((direction) => (
              <tr key={direction._id} className="hover:bg-muted/50">
                <td className="px-4 py-3">
                  <GripVertical className="w-4 h-4 text-muted-foreground" />
                </td>
                <td className="px-4 py-3 font-medium">{direction.title}</td>
                <td className="px-4 py-3 text-muted-foreground">{direction.ageRange}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    direction.isActive 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {direction.isActive ? 'Активно' : 'Скрыто'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <Button size="sm" variant="ghost" onClick={() => startEdit(direction)}>
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => handleDelete(direction._id)}>
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {directions.length === 0 && (
          <div className="p-8 text-center text-muted-foreground">
            Нет направлений. Добавьте первое направление.
          </div>
        )}
      </div>
    </div>
  )
}
