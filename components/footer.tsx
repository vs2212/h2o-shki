import Link from 'next/link'
import { Droplets, Phone, Mail, MapPin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Wave decoration */}
      <div className="relative h-16 overflow-hidden">
        <svg
          className="absolute bottom-0 w-full h-full"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            className="fill-background"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Droplets className="h-8 w-8 text-secondary" />
              <span className="font-heading text-xl font-bold">H2O&apos;шки</span>
            </Link>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Детский спортивный центр. 
              Более 10 направлений для всестороннего развития вашего ребенка.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-heading font-semibold mb-4">Навигация</h3>
            <ul className="space-y-2">
              {[
                { href: '/directions', label: 'Направления' },
                { href: '/schedule', label: 'Расписание' },
                { href: '/events', label: 'Мероприятия' },
                { href: '/news', label: 'Новости' },
                { href: '/gallery', label: 'Галерея' },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Directions */}
          <div>
            <h3 className="font-heading font-semibold mb-4">Направления</h3>
            <ul className="space-y-2">
              {[
                'Плавание',
                'Спортивная гимнастика',
                'Бокс',
                'Хореография',
                'Каратэ киокушин',
              ].map((item) => (
                <li key={item}>
                  <span className="text-primary-foreground/80 text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="font-heading font-semibold mb-4">Контакты</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                <span className="text-primary-foreground/80 text-sm">
                  г. Челябинск, ул. Дмитрия Неаполитанова, д. 32
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-secondary shrink-0" />
                <a
                  href="tel:+7 (351) 220-96-90"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
                >
                  +7 (351) 220-96-90
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-accent shrink-0" />
                <a
                  href="mailto:info@h2oshki.ru"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
                >
                  info@h2oshki.ru
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground/60 text-sm">
            &copy; {new Date().getFullYear()} H2O&apos;шки. Все права защищены.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/about" className="text-primary-foreground/60 hover:text-primary-foreground text-sm transition-colors">
              О центре
            </Link>
            <Link href="/contacts" className="text-primary-foreground/60 hover:text-primary-foreground text-sm transition-colors">
              Контакты
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
