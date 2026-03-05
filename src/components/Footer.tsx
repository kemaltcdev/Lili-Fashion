import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-charcoal">

      {/* ── Main links grid ───────────────────────────────── */}
      <div className="px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8">

          {/* Kupovina */}
          <div>
            <h4 className="text-[10px] font-medium tracking-[0.25em] uppercase text-gold mb-6">
              Kupovina
            </h4>
            <ul className="space-y-3.5">
              {[
                { label: 'Sve kolekcije', href: '/kolekcije' },
                { label: 'Krzneni Kaputi', href: '/kolekcije/krzneni-kaputi' },
                { label: 'Haljine', href: '/kolekcije/haljine' },
                { label: 'Jakne', href: '/kolekcije/jakne' },
                { label: 'Pantalone', href: '/kolekcije/pantalone' },
                { label: 'Džemperi', href: '/kolekcije/dzemperi' },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.href} className="text-sm text-cream hover:text-gold transition-colors font-light">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* O Nama */}
          <div>
            <h4 className="text-[10px] font-medium tracking-[0.25em] uppercase text-gold mb-6">
              O Nama
            </h4>
            <ul className="space-y-3.5">
              {[
                { label: 'Naša Priča', href: '/o-nama' },
                { label: 'Zanatstvo', href: '/o-nama' },
                { label: 'Lookbook', href: '/lookbook' },
                { label: 'Butici', href: '/kontakt' },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.href} className="text-sm text-cream hover:text-gold transition-colors font-light">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Podrška */}
          <div>
            <h4 className="text-[10px] font-medium tracking-[0.25em] uppercase text-gold mb-6">
              Podrška
            </h4>
            <ul className="space-y-3.5">
              {[
                { label: 'Kontakt', href: '/kontakt' },
                { label: 'Dostava i Povrati', href: '/dostava-povrati' },
                { label: 'Vodič za Veličine', href: '/vodic-velicine' },
                { label: 'Česta Pitanja', href: '/faq' },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.href} className="text-sm text-cream hover:text-gold transition-colors font-light">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontakt */}
          <div>
            <h4 className="text-[10px] font-medium tracking-[0.25em] uppercase text-gold mb-6">
              Kontakt
            </h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:+38733000000" className="flex items-start gap-3 text-sm text-cream hover:text-gold transition-colors font-light group">
                  <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  +387 33 000 000
                </a>
              </li>
              <li>
                <a href="mailto:info@lilifashion.ba" className="flex items-start gap-3 text-sm text-cream hover:text-gold transition-colors font-light group">
                  <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  info@lilifashion.ba
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-sm text-cream/60 font-light">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>Sarajevo, BiH<br />Pon–Pet, 9:00–18:00 h</span>
                </div>
              </li>
            </ul>

            {/* Socijalne mreže */}
            <div className="flex gap-5 mt-8">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                className="text-cream hover:text-gold transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                className="text-cream hover:text-gold transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ────────────────────────────────────── */}
      <div className="border-t border-cream/10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <img src="/images/lili fashion logo.png" alt="Lili Fashion" className="h-14 w-auto brightness-0 invert" />
            <span className="font-serif text-xl tracking-[0.2em] uppercase text-cream">Lili Fashion</span>
          </Link>
          <p className="text-[11px] text-cream/40 tracking-widest">
            &copy; {new Date().getFullYear()} Lili Fashion. Sva prava zadržana.
          </p>
          <div className="flex items-center gap-5 text-[11px] text-cream/50 tracking-widest">
            <Link to="/faq" className="hover:text-cream transition-colors">Politika Privatnosti</Link>
            <span className="text-cream/20">·</span>
            <Link to="/faq" className="hover:text-cream transition-colors">Uslovi Korištenja</Link>
          </div>
        </div>
      </div>

    </footer>
  );
}
