import Image from 'next/image'
import { SectionTitle } from '@/components/decorations'
import { Users, Award, Target, Heart } from 'lucide-react'

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              О центре <span className="text-primary">H2O&apos;шки</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
              Мы создаём пространство, где дети влюбляются в спорт и развиваются гармонично
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
                Наша история
              </h2>
              <p className="text-muted-foreground text-lg mb-4">
                Центр H2O&apos;шки был основан в 2018 году с миссией сделать спортивное развитие 
                детей доступным и увлекательным. За 8 лет работы мы помогли более чем 500 детям 
                найти своё спортивное направление.
              </p>
              <p className="text-muted-foreground text-lg">
                Наши тренеры — профессиональные спортсмены и педагоги, которые знают, как 
                заинтересовать ребёнка и помочь ему достичь результатов.
              </p>
            </div>
            
            <div className="relative">
              <div className="relative aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-[3rem] rotate-6" />
                <div className="absolute inset-0 bg-card rounded-[3rem] shadow-2xl overflow-hidden">
                  <Image
                    src="/images/about/pool-main.png"
                    alt="Наш бассейн"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <SectionTitle 
            title="Наши ценности" 
            subtitle="Принципы, которыми мы руководствуемся в работе"
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Heart, title: 'Любовь к детям', description: 'Индивидуальный подход к каждому ребёнку' },
              { icon: Award, title: 'Профессионализм', description: 'Квалифицированные тренеры с опытом' },
              { icon: Target, title: 'Результат', description: 'Видимый прогресс в развитии навыков' },
              { icon: Users, title: 'Сообщество', description: 'Дружная команда родителей и детей' },
            ].map((value, index) => (
              <div key={index} className="bg-card rounded-2xl p-6 border border-border">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl mb-4">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pool Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <SectionTitle 
            title="Наши бассейны" 
            subtitle="Современные условия для тренировок"
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { src: '/images/about/pool-large.png', title: 'Большой бассейн', description: '25 метров, 6 дорожек' },
              { src: '/images/about/pool-medium.png', title: 'Средний бассейн', description: '15 метров, обучение' },
              { src: '/images/about/pool-small.png', title: 'Малый бассейн', description: 'Для малышей' },
            ].map((pool, index) => (
              <div key={index} className="bg-card rounded-2xl overflow-hidden border border-border">
                <div className="relative h-48">
                  <Image
                    src={pool.src}
                    alt={pool.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl font-semibold text-foreground mb-2">
                    {pool.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {pool.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <SectionTitle 
            title="Наша команда" 
            subtitle="Профессиональные тренеры и педагоги"
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { src: '/images/team/trainer-1.png', name: 'Анна Иванова', role: 'Главный тренер' },
              { src: '/images/team/trainer-2.png', name: 'Петр Сидоров', role: 'Тренер по плаванию' },
              { src: '/images/team/trainer-3.png', name: 'Мария Петрова', role: 'Тренер по аквааэробике' },
              { src: '/images/team/trainer-4.png', name: 'Дмитрий Козлов', role: 'Тренер по водному поло' },
            ].map((trainer, index) => (
              <div key={index} className="bg-card rounded-2xl overflow-hidden border border-border text-center">
                <div className="relative h-64">
                  <Image
                    src={trainer.src}
                    alt={trainer.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-lg font-semibold text-foreground mb-1">
                    {trainer.name}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {trainer.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}