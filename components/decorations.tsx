export function WaveDecoration({ className = '', flip = false }: { className?: string; flip?: boolean }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <svg
        className={`w-full h-full ${flip ? 'rotate-180' : ''}`}
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        <path
          d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
          className="fill-primary/10"
        />
      </svg>
    </div>
  )
}

export function BubbleDecoration({ className = '' }: { className?: string }) {
  return (
    <div className={`absolute pointer-events-none ${className}`}>
      <div className="relative">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-primary/10 animate-float"
            style={{
              width: `${20 + Math.random() * 40}px`,
              height: `${20 + Math.random() * 40}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>
    </div>
  )
}

export function SectionTitle({ 
  title, 
  subtitle,
  centered = true 
}: { 
  title: string
  subtitle?: string
  centered?: boolean 
}) {
  return (
    <div className={`mb-8 md:mb-12 ${centered ? 'text-center' : ''}`}>
      <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground text-balance">
        {title}
      </h2>
      <div
        className={`mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-primary via-secondary to-accent ${
          centered ? 'mx-auto' : ''
        }`}
      />
      {subtitle && (
        <p className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
          {subtitle}
        </p>
      )}
    </div>
  )
}
