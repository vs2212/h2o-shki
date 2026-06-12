'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Plus, Pencil, Trash2 } from 'lucide-react'

interface ScheduleItem {
  _id: string
  dayOfWeek: number
  time: string
  direction: string
  ageGroup: string
  trainer: string
  pool: string
  isActive: boolean
}

const DAYS = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота']

export default function ScheduleAdminPage() {
  const [schedule, setSchedule] = useState<ScheduleItem[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState<Partial<ScheduleItem>>({})
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    fetchSchedule()
  }, [])

  async function fetchSchedule() {
    try {
      const res = await fetch('/api/admin/schedule')
      const data = await res.json()
      setSchedule(data)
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
        await fetch('/api/admin/schedule', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...formData, _id: editingId }),
        })
      } else {
        await fetch('/api/admin/schedule', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        })
      }
      setShowForm(false)
      setEditingId(null)
      setFormData({})
      fetchSchedule()
    } catch (error) {
      console.error('Error:', error)
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Удалить запись расписания?')) return
    try {
      await fetch(`/api/admin/schedule?id=${id}`, { method: 'DELETE' })
      fetchSchedule()
    } catch (error) {
      console.error('Error:', error)
    }
  }

  function startEdit(item: ScheduleItem) {
    setEditingId(item._id)
    setFormData(item)
    setShowForm(true)
  }

  function startCreate() {
    setEditingId(null)
    setFormData({ isActive: true, dayOfWeek: 1 })
    setShowForm(true)
  }

  if (loading) {
    return <div className="p-6">Загрузка...</div>
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Расписание</h1>
        <Button onClick={startCreate}>
          <Plus className="w-4 h-4 mr-2" />
          Добавить
        </Button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">
              {editingId ? 'Редактировать' : 'Создать'} запись
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">День недели</label>
                <select
                  value={formData.dayOfWeek ?? 1}
                  onChange={(e) => setFormData({ ...formData, dayOfWeek: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border rounded-lg bg-background"
                >
                  {DAYS.map((day, index) => (
                    <option key={index} value={index}>{day}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Время</label>
                <input
                  type="time"
                  value={formData.time || ''}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-background"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Направление</label>
                <input
                  type="text"
                  value={formData.direction || ''}
                  onChange={(e) => setFormData({ ...formData, direction: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-background"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Возрастная группа</label>
                <input
                  type="text"
                  value={formData.ageGroup || ''}
                  onChange={(e) => setFormData({ ...formData, ageGroup: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-background"
                  placeholder="например: 5-7 лет"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Тренер</label>
                <input
                  type="text"
                  value={formData.trainer || ''}
                  onChange={(e) => setFormData({ ...formData, trainer: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-background"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Бассейн</label>
                <input
                  type="text"
                  value={formData.pool || ''}
                  onChange={(e) => setFormData({ ...formData, pool: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-background"
                  placeholder="например: Малый бассейн"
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
              <th className="px-4 py-3 text-left text-sm font-medium">День</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Время</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Направление</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Возраст</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Тренер</th>
              <th className="px-4 py-3 text-right text-sm font-medium">Действия</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {schedule.map((item) => (
              <tr key={item._id} className="hover:bg-muted/50">
                <td className="px-4 py-3 font-medium">{DAYS[item.dayOfWeek]}</td>
                <td className="px-4 py-3">{item.time}</td>
                <td className="px-4 py-3">{item.direction}</td>
                <td className="px-4 py-3 text-muted-foreground">{item.ageGroup}</td>
                <td className="px-4 py-3 text-muted-foreground">{item.trainer}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <Button size="sm" variant="ghost" onClick={() => startEdit(item)}>
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => handleDelete(item._id)}>
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {schedule.length === 0 && (
          <div className="p-8 text-center text-muted-foreground">
            Нет записей в расписании. Добавьте первую запись.
          </div>
        )}
      </div>
    </div>
  )
}
