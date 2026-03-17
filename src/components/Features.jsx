import { useEffect, useRef } from 'react'

const SERVICES = [
  {
    icon: '⚡',
    title: 'Elektroinštalácie',
    description:
      'Kompletné elektroinštalácie novostavieb, rekonštrukcie existujúcich rozvodov a výmena zastaraných elektrických systémov. Zabezpečíme návrh, realizáciu aj revíziu podľa platných noriem STN. Pracujeme s kvalitnými materiálmi od overených dodávateľov.',
  },
  {
    icon: '🔧',
    title: 'Opravy a údržba',
    description:
      'Rýchle a spoľahlivé opravy elektrických porúch, výmena zásuviek, vypínačov a ističov. K dispozícii sme aj pre urgentné prípady — kontaktujte nás a dohodneme termín čo najskôr. Diagnostikujeme problém a navrhneme najefektívnejšie riešenie.',
  },
  {
    icon: '💡',
    title: 'Návrh osvetlenia',
    description:
      'Návrh a montáž moderného osvetlenia pre interiéry aj exteriéry. Od LED pásov cez bodové svietidlá až po inteligentné ovládanie osvetlenia. Poradíme Vám s výberom svietidiel aj ich optimálnym umiestnením pre maximálny komfort.',
  },
  {
    icon: '🏠',
    title: 'Inteligentná domácnosť',
    description:
      'Inštalácia a konfigurácia systémov inteligentnej domácnosti vrátane automatického ovládania osvetlenia, žalúzií, kúrenia a bezpečnostných systémov. Pomôžeme Vám vybrať riešenie, ktoré najlepšie vyhovuje Vašim potrebám a rozpočtu.',
  },
  {
    icon: '🔌',
    title: 'Revízie a kontroly',
    description:
      'Pravidelné revízie elektrických zariadení a rozvodov podľa platnej legislatívy. Vydáme Vám revíznu správu potrebnú pre kolaudáciu, poistenie alebo predaj nehnuteľnosti. Zabezpečíme súlad s aktuálnymi bezpečnostnými predpismi.',
  },
  {
    icon: '🛡️',
    title: 'Prepäťová ochrana',
    description:
      'Montáž prepäťových ochrán a bleskozvodov na ochranu Vášho majetku pred účinkami blesku a prepätia v elektrickej sieti. Chránime Vaše spotrebiče aj elektroniku pred nečakanými výpadkami a poškodením napäťovými špičkami.',
  },
]

export default function Features() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        })
      },
      { threshold: 0.1 }
    )
    const els = sectionRef.current?.querySelectorAll('.fade-in')
    els?.forEach((el) => observer.observe(el))
    return () => els?.forEach((el) => observer.unobserve(el))
  }, [])

  return (
    <section id="sluzby" ref={sectionRef} className="bg-gray-900 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in">
          <h2
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Naše služby
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Ponúkame komplexné elektrikárske služby pre domácnosti, byty aj komerčné priestory
            v Bratislave a širšom okolí.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, i) => (
            <div
              key={service.title}
              className="fade-in bg-gray-800/50 border border-gray-700/50 rounded-xl p-6 md:p-8 hover:scale-[1.02] hover:shadow-lg transition-all duration-300"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-3">{service.title}</h3>
              <p className="text-base text-gray-400 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
