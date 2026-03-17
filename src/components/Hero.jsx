import { useEffect, useRef } from 'react'

export default function Hero() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )
    const els = sectionRef.current?.querySelectorAll('.fade-in')
    els?.forEach((el) => observer.observe(el))
    return () => els?.forEach((el) => observer.unobserve(el))
  }, [])

  return (
    <section
      id="domov"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://loremflickr.com/1200/800/electrician,wiring?random=1"
          alt="Elektrikár pri práci na elektroinštalácii"
          loading="eager"
          className="object-cover w-full h-full"
          onError={(e) => {
            e.target.onerror = null
            e.target.style.display = 'none'
            e.target.parentElement.classList.add('bg-gradient-to-br', 'from-gray-900', 'to-gray-950')
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-gray-950/90 via-gray-900/80 to-blue-950/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-24">
        <div className="fade-in">
          <span className="inline-block text-blue-400 font-semibold text-lg mb-4 tracking-wide">
            ⚡ Elektrikár Bratislava
          </span>
        </div>

        <h1
          className="fade-in text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-6"
          style={{ fontFamily: "'Playfair Display', serif", transitionDelay: '0.1s' }}
        >
          Profesionálne elektroinštalácie
          <br />
          <span className="text-blue-400">pre Váš domov aj firmu</span>
        </h1>

        <p
          className="fade-in text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-8 leading-relaxed"
          style={{ transitionDelay: '0.2s' }}
        >
          Volám sa Peter Kováč a už viac ako 15 rokov poskytujem spoľahlivé elektrikárske
          služby v Bratislave a okolí. Od kompletných elektroinštalácií cez opravy až po
          revízie — vždy kvalitne, bezpečne a za férovú cenu.
        </p>

        <div className="fade-in flex flex-col sm:flex-row items-center justify-center gap-4" style={{ transitionDelay: '0.3s' }}>
          <a
            href="#kontakt"
            className="bg-blue-500 hover:bg-blue-400 text-white font-semibold px-8 py-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-950"
          >
            Požiadať o cenovú ponuku
          </a>
          <a
            href="#sluzby"
            className="border border-gray-400 hover:border-white text-gray-300 hover:text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-950"
          >
            Zistiť viac o službách
          </a>
        </div>

        <div className="fade-in mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto" style={{ transitionDelay: '0.4s' }}>
          {[
            { num: '15+', label: 'rokov skúseností' },
            { num: '2 000+', label: 'spokojných klientov' },
            { num: '24h', label: 'pohotovostný servis' },
            { num: '100 %', label: 'certifikované práce' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-blue-400">{stat.num}</div>
              <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
