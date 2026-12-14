type Partner = {
  name: string
  href: string
  logoSrc: string
  badge?: string
}

const partners: Partner[] = [
  {
    name: 'EF Education First',
    href: 'https://www.ef.se',
    logoSrc: '/ef-logo.png',
    badge: 'Officiell huvudsponsor',
  },
]

export function Footer() {
  return (
    <footer className="border-t border-white/8 bg-night">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-6 md:px-8 md:py-7">
        <div className="flex items-center gap-2 text-sm font-medium text-zinc-400">
          <span>Powered by AllPlay</span>
          <img
            src="/allplay-logo.png"
            alt="AllPlay"
            className="h-6 w-auto object-contain md:h-7"
          />
        </div>

        <a
          href="https://getallplay.com"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex"
          aria-label="Hämta AllPlay i App Store"
        >
          <img
            src="/app-store-sv.png"
            alt="Hämta i App Store"
            className="h-9 w-auto object-contain transition-opacity hover:opacity-80 md:h-10"
          />
        </a>

        <section className="mt-5 w-full border-t border-white/10 pt-5 md:mt-6 md:pt-6">
          <h2 className="text-center text-sm font-medium uppercase tracking-[0.12em] text-zinc-400">
            Officiella Partners
          </h2>
          <div className="mx-auto mt-5 flex max-w-md flex-wrap items-start justify-center gap-x-10 gap-y-5 md:mt-6 md:gap-x-14">
            {partners.map((partner) => (
              <a
                key={partner.name}
                href={partner.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-44 flex-col items-center transition-opacity hover:opacity-80"
              >
                {partner.badge ? (
                  <span className="mb-2 text-[10px] font-bold uppercase tracking-wider text-accent">
                    {partner.badge}
                  </span>
                ) : null}
                <img
                  src={partner.logoSrc}
                  alt={partner.name}
                  className="h-12 w-auto object-contain md:h-14"
                />
                <span className="mt-2 text-center text-sm font-medium text-zinc-400 group-hover:text-ink">
                  {partner.name}
                </span>
              </a>
            ))}
          </div>
        </section>

        <div className="mt-5 w-full max-w-xs border-t border-white/10 pt-4 text-center">
          <p className="text-xs font-medium text-zinc-500">
            © 2026–2027 Sthlm Seven. Alla rättigheter förbehållna.
          </p>
        </div>
      </div>
    </footer>
  )
}
