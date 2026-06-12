import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { WaveDecoration, SectionTitle } from '@/components/decorations'
import { connectToDatabase } from '@/lib/mongodb'
import type { ContactInfo } from '@/lib/models'
import { ArrowRight, Droplets, MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react'

async function getContactInfo() {
  try {
    const { db } = await connectToDatabase()
    const contactInfo = await db.collection<ContactInfo>('contacts').findOne({})
    return contactInfo
  } catch {
    return null
  }
}

export default async function ContactsPage() {
  const contactInfo = await getContactInfo()

  const defaultContact = {
    address: 'г. Челябинск, ул. Дмитрия Неаполитанова, д. 32',
    phone: '+7 (351) 220-96-90, доб. 2',
    email: 'info@h2oshki.ru',
    workingHours: 'ПН-ПТ: 15:00-21:00,\nСБ-ВС: 9:30-14:30',
    
    socialLinks: {
      vk: 'https://vk.com/kids_h2o',
      telegram: 'https://t.me/kuratorh2o_fitness',
      whatsapp: 'https://wa.me/74951234567',
    },
  }

  const contact = contactInfo || defaultContact

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Droplets className="h-4 w-4" />
              Контакты
            </div>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground text-balance">
              Свяжитесь с нами
            </h1>
            <p className="mt-6 text-lg text-muted-foreground text-pretty">
              Мы всегда рады ответить на ваши вопросы. Выберите удобный способ связи 
              или приходите к нам в гости.
            </p>
          </div>
        </div>
        <WaveDecoration className="absolute bottom-0 left-0 right-0 h-16" />
      </section>

      {/* Contact Info */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Address */}
            <div className="bg-card p-6 rounded-2xl border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl mb-4">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                Адрес
              </h3>
              <p className="text-muted-foreground text-sm">
                {contact.address}
              </p>
            </div>

            {/* Phone */}
            <div className="bg-card p-6 rounded-2xl border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl mb-4">
                <Phone className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                Телефон
              </h3>
              <a
                href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`}
                className="text-muted-foreground text-sm hover:text-primary transition-colors"
              >
                {contact.phone}
              </a>
            </div>

            {/* Email */}
            <div className="bg-card p-6 rounded-2xl border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl mb-4">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                Email
              </h3>
              <a
                href={`mailto:${contact.email}`}
                className="text-muted-foreground text-sm hover:text-primary transition-colors"
              >
                {contact.email}
              </a>
            </div>

            {/* Working Hours */}
            <div className="bg-card p-6 rounded-2xl border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl mb-4">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                Режим работы
              </h3>
              <p className="text-muted-foreground text-sm whitespace-pre-line">
                  {contact.workingHours}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Map & Social */}
      <section className="py-16 md:py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Map Placeholder */}
            <div>
              <SectionTitle title="Как нас найти" centered={false} />
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-card border border-border">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <MapPin className="h-12 w-12 text-primary mx-auto mb-4" />
                    <p className="text-foreground font-medium mb-2">{contact.address}</p>
                    
                    <a
                      href={`https://yandex.ru/maps/?text=${encodeURIComponent(contact.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-primary text-sm font-medium mt-4 hover:underline"
                    >
                      Открыть в Яндекс.Картах
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links & Messengers */}
            <div>
              <SectionTitle title="Мессенджеры и соцсети" centered={false} />
              <div className="space-y-4">
                  {contact.socialLinks?.whatsapp && (
                  <a
                    href={contact.socialLinks.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 bg-card p-4 rounded-xl border border-border hover:border-primary/50 hover:shadow-md transition-all"
                  >
                    <div className="w-12 h-12 bg-[#25D366]/10 rounded-xl flex items-center justify-center">
                      <MessageCircle className="h-6 w-6 text-[#25D366]" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">Звонок</div>
                      <div className="text-sm text-muted-foreground">{contact.phone}</div>
                    </div>
                  </a>
                )}
                {contact.socialLinks?.telegram && (
                  <a
                    href={contact.socialLinks.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 bg-card p-4 rounded-xl border border-border hover:border-primary/50 hover:shadow-md transition-all"
                  >
                    <div className="w-12 h-12 bg-[#0088cc]/10 rounded-xl flex items-center justify-center">
                      <MessageCircle className="h-6 w-6 text-[#0088cc]" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">Telegram</div>
                      <div className="text-sm text-muted-foreground">@h2oshki</div>
                    </div>
                  </a>
                )}
                
              
                
                {contact.socialLinks?.vk && (
                  <a
                    href={contact.socialLinks.vk}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 bg-card p-4 rounded-xl border border-border hover:border-primary/50 hover:shadow-md transition-all"
                  >
                    <div className="w-12 h-12 bg-[#4a76a8]/10 rounded-xl flex items-center justify-center">
                      <span className="text-[#4a76a8] font-bold">VK</span>
                    </div>
                    <div>
                      <div className="font-medium text-foreground">ВКонтакте</div>
                      <div className="text-sm text-muted-foreground">Наша группа</div>
                    </div>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-balance">
            Готовы записаться?
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto text-pretty">
            Заполните форму заявки, и мы свяжемся с вами в ближайшее время, 
            чтобы подобрать удобное время для занятий.
          </p>
          <div className="mt-8">
            <Button asChild size="lg" className="rounded-full px-8 bg-white text-primary hover:bg-white/90">
              <Link href="/feedback">
                Оставить заявку
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
