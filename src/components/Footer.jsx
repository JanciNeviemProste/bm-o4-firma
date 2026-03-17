export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 text-white font-bold text-xl mb-4">
              <span className="text-blue-500 text-2xl">⚡</span>
              Peter Kováč
            </div>
            <p className="text-gray-400 leading-relaxed">
              Profesionálny elektrikár s viac ako 15-ročnými skúsenosťami.
              Kvalitné a bezpečné elektrikárske služby v Bratislave a okolí.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Rýchle odkazy</h3>
            <ul className="space-y-2">
              {[
                { label: 'Domov', href: '#domov' },
                { label: 'Služby', href: '#sluzby' },
                { label: 'Kontakt', href: '#kontakt' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-1"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Kontakt</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Bajkalská 28, 821 09 Bratislava</li>
              <li>+421 903 456 789</li>
              <li>peter@elektrikar-bratislava.sk</li>
              <li>IČO: 12 345 678</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          © 2026 Peter Kováč — Elektrikár Bratislava. Všetky práva vyhradené.
        </div>
      </div>
    </footer>
  )
}
