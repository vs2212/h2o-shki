'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { WaveDecoration, SectionTitle } from '@/components/decorations'
import { ArrowRight, Droplets, CheckCircle, Loader2 } from 'lucide-react'

const directions = [
  'День рождения',
  'Плавание',
  'Хореография',
  'Спортивная гимнастика',
  'Дэнс микс',
  'Бокс',
  'Тайский бокс',
  'Каратэ киокушин',
  'Самбо',
  'Детский фитнес',
  'Джампинг',
]

export default function FeedbackPage() {
  const [formData, setFormData] = useState({
    parentName: '',
    childName: '',
    childAge: '',
    phone: '',
    email: '',
    direction: '',
    message: '',
    contactMethod: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')

    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          childAge: parseInt(formData.childAge) || 0,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to submit')
      }

      setIsSuccess(true)
    } catch {
      setError('Произошла ошибка. Пожалуйста, попробуйте позже.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSuccess) {
    return (
      <section className="min-h-[70vh] flex items-center justify-center py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-6">
              <CheckCircle className="h-10 w-10 text-primary" />
            </div>
            <h1 className="font-heading text-3xl font-bold text-foreground mb-4">
              Заявка отправлена!
            </h1>
            <p className="text-muted-foreground mb-8">
              Спасибо за вашу заявку! Мы свяжемся с вами в ближайшее время для подтверждения записи.
            </p>
            <Button asChild className="rounded-full px-8 bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/">
                Вернуться на главную
              </Link>
            </Button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-10 pb-6 md:pt-12 md:pb-8 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground text-balance">
              Оставить заявку
            </h1>
            <p className="mt-6 text-lg text-muted-foreground text-pretty">
              Заполните форму, и мы свяжемся с вами в ближайшее время.
            </p>
          </div>
        </div>
        <WaveDecoration className="absolute bottom-0 left-0 right-0 h-16" />
      </section>

      {/* Form Section */}
      <section className="py-10 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto relative z-10 -mt-24 md:-mt-32">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Parent Name */}
              <div>
                <label htmlFor="parentName" className="block text-sm font-medium text-black mb-2">
                  Ваше имя <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  id="parentName"
                  name="parentName"
                  required
                  value={formData.parentName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                  placeholder="Иванова Мария"
                />
              </div>

              {/* Child Info */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="childName" className="block text-sm font-medium text-foreground mb-2">
                    Имя ребенка <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    id="childName"
                    name="childName"
                    required
                    value={formData.childName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                    placeholder="Петя"
                  />
                </div>
                <div>
                  <label htmlFor="childAge" className="block text-sm font-medium text-foreground mb-2">
                    Возраст ребенка <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="number"
                    id="childAge"
                    name="childAge"
                    required
                    min="0"
                    max="14"
                    value={formData.childAge}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                    placeholder="5"
                  />
                </div>
              </div>

              {/* Contact Info */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                    Телефон <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                    placeholder="+7 (999) 123-45-67"
                  />
                </div>
                {/* Способ связи */}
<div>
  <label className="block text-sm font-medium text-foreground mb-2">
    Удобный способ связи <span className="text-destructive">*</span>
  </label>

  <div className="flex flex-col gap-2">

    <label className="flex items-center gap-2 cursor-pointer">
      <input
        type="radio"
        name="contactMethod"
        value="call"
        required
        onChange={handleChange}
      />
      <span>Звонок</span>
    </label>

    <label className="flex items-center gap-2 cursor-pointer">
      <input
        type="radio"
        name="contactMethod"
        value="max"
        required
        onChange={handleChange}
      />
      <span>Сообщение MAX</span>
    </label>

  </div>
</div>
                
              </div>

              {/* Direction */}
              <div>
                <label htmlFor="direction" className="block text-sm font-medium text-foreground mb-2">
                  Интересующее направление
                </label>
                <select
                  id="direction"
                  name="direction"
                  value={formData.direction}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                >
                  <option value="">Выберите направление</option>
                  {directions.map((dir) => (
                    <option key={dir} value={dir}>
                      {dir}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Комментарий
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors resize-none"
                  placeholder="Дополнительная информация или вопросы..."
                />
              </div>

              {error && (
                <div className="p-4 bg-destructive/10 text-destructive rounded-xl text-sm">
                  {error}
                </div>
              )}

              {/* Submit */}
              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Отправка...
                  </>
                ) : (
                  <>
                    Отправить заявку
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </>
                )}
              </Button>

              <p className="text-center text-sm text-muted-foreground">
                Нажимая кнопку, вы соглашаетесь на обработку персональных данных
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 md:py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <SectionTitle 
            title="Что будет дальше?" 
            subtitle="После отправки заявки"
          />
          
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                step: '1',
                title: 'Мы свяжемся с вами',
                description: 'В течение 1-2 рабочих дней наш менеджер позвонит вам для уточнения деталей',
              },
              {
                step: '2',
                title: 'Подберем группу',
                description: 'Поможем выбрать подходящее направление и удобное время для занятий',
              },
              {
                step: '3',
                title: 'Пробное занятие',
                description: 'Приглашаем на пробное занятие, чтобы вы могли познакомиться с нами',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-card p-6 rounded-2xl border border-border text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary text-primary-foreground rounded-full font-bold text-lg mb-4">
                  {item.step}
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
