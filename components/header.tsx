'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-primary/15 shadow-sm">
      <nav className="container mx-auto px-4">

        <div className="flex items-center justify-between h-16 md:h-24">

          {/* LOGO */}
          <Link href="/" className="flex items-center">
            <img
              src="/h2ologo.png"
              alt="Logo"
              className="h-16 w-16 md:h-24 md:w-28 object-contain"
            />
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden lg:flex items-center gap-4">

            <Link href="/" className="px-3 py-2 text-xl font-medium text-muted-foreground hover:text-primary rounded-lg hover:bg-muted">
              Главная
            </Link>

            <Link href="/directions" className="px-3 py-2 text-xl font-medium text-muted-foreground hover:text-primary rounded-lg hover:bg-muted">
              Направления
            </Link>

            <Link href="/schedule" className="px-3 py-2 text-xl font-medium text-muted-foreground hover:text-primary rounded-lg hover:bg-muted">
              День рождения
            </Link>

            {/* DROPDOWN */}
            <div className="relative group">

              <button className="px-3 py-2 text-xl font-medium text-muted-foreground hover:text-primary rounded-lg hover:bg-muted">
                Жизнь клуба
              </button>

              <div className="
                absolute left-0 top-full pt-1 z-50
                opacity-0 translate-y-2
                pointer-events-none

                group-hover:opacity-100
                group-hover:translate-y-0
                group-hover:pointer-events-auto

                transition-all duration-200 ease-out
              ">

                <div className="bg-card border border-border rounded-lg shadow-lg min-w-[200px] overflow-hidden">

                  <Link
                    href="/about"
                    className="block px-4 py-2 text-sm hover:bg-muted"
                  >
                    О нас
                  </Link>

                  <Link
                    href="/events"
                    className="block px-4 py-2 text-sm hover:bg-muted"
                  >
                    Мероприятия
                  </Link>

                  <Link
                    href="/news"
                    className="block px-4 py-2 text-sm hover:bg-muted"
                  >
                    Новости
                  </Link>

                  <Link
                    href="/gallery"
                    className="block px-4 py-2 text-sm hover:bg-muted"
                  >
                    Фотогалерея
                  </Link>

                </div>

              </div>

            </div>

            <Link href="/contacts" className="px-3 py-2 text-xl font-medium text-muted-foreground hover:text-primary rounded-lg hover:bg-muted">
              Контакты
            </Link>

          </div>

          {/* CTA */}
          <div className="hidden md:block">
            <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-3 text-xl">
              <Link href="/feedback">Записаться</Link>
            </Button>
          </div>

          {/* MOBILE */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>

        </div>

        {/* MOBILE MENU */}
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-border flex flex-col gap-2">

            <Link href="/" className="px-4 py-3 hover:bg-muted rounded-lg" onClick={() => setIsOpen(false)}>
              Главная
            </Link>

            <Link href="/directions" className="px-4 py-3 hover:bg-muted rounded-lg" onClick={() => setIsOpen(false)}>
              Направления
            </Link>

            <Link href="/schedule" className="px-4 py-3 hover:bg-muted rounded-lg" onClick={() => setIsOpen(false)}>
              День рождения
            </Link>

            <div className="px-4 font-semibold text-muted-foreground">
              Жизнь клуба
            </div>

            <Link href="/about" className="px-6 py-2 hover:bg-muted rounded-lg" onClick={() => setIsOpen(false)}>
              О нас
            </Link>

            <Link href="/events" className="px-6 py-2 hover:bg-muted rounded-lg" onClick={() => setIsOpen(false)}>
              Мероприятия
            </Link>

            <Link href="/news" className="px-6 py-2 hover:bg-muted rounded-lg" onClick={() => setIsOpen(false)}>
              Новости
            </Link>

            <Link href="/gallery" className="px-6 py-2 hover:bg-muted rounded-lg" onClick={() => setIsOpen(false)}>
              Фотогалерея
            </Link>

            <Link href="/contacts" className="px-4 py-3 hover:bg-muted rounded-lg" onClick={() => setIsOpen(false)}>
              Контакты
            </Link>

            <div className="pt-2 px-4">
              <Button asChild className="w-full">
                <Link href="/feedback" onClick={() => setIsOpen(false)}>
                  Записаться
                </Link>
              </Button>
            </div>

          </div>
        )}

      </nav>
    </header>
  )
}