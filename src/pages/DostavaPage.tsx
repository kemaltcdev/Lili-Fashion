import React from 'react';
import { motion } from 'framer-motion';
import { Truck, Package, RefreshCw, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

const deliveryOptions = [
  { type: 'Standardna dostava', time: '2–4 radna dana', price: 'Besplatno (iznad 500 KM)', priceBelow: '15 KM' },
  { type: 'Express dostava', time: '1–2 radna dana', price: '35 KM', priceBelow: '35 KM' },
  { type: 'Preuzimanje u butiku', time: 'Isti dan', price: 'Besplatno', priceBelow: 'Besplatno' },
];

const returnSteps = [
  { num: '01', title: 'Kontaktirajte nas', desc: 'Pošaljite email na info@lilifashion.ba s brojem narudžbe i razlogom povrata.' },
  { num: '02', title: 'Dobijete potvrdu', desc: 'U roku od 24h šaljemo potvrdu i uputu za pakovanje i slanje.' },
  { num: '03', title: 'Pošaljite artikal', desc: 'Koristite naš besplatni kurir ili dostavite u butik. Originalna ambalaža je poželjna.' },
  { num: '04', title: 'Povrat sredstava', desc: 'Nakon pregleda (3–5 dana), povrat se procesira u roku od 5–10 radnih dana.' },
];

export function DostavaPage() {
  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <Navbar />

      <main className="flex-grow pt-24">
        <div className="bg-charcoal py-16 px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="block text-xs font-medium tracking-[0.2em] text-gold mb-4 uppercase">
              Informacije
            </span>
            <h1 className="font-serif text-4xl md:text-5xl text-cream">Dostava & Povrati</h1>
          </motion.div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">

          {/* Icons overview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            {[
              { icon: Truck, title: 'Brza dostava', desc: '2–4 radna dana' },
              { icon: Package, title: 'Premium pakovanje', desc: 'Signature ambalaža' },
              { icon: RefreshCw, title: 'Besplatni povrat', desc: '30 dana' },
              { icon: Shield, title: 'Sigurna kupovina', desc: 'SSL zaštita' },
            ].map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 border border-soft-gray flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-5 h-5 text-gold" />
                </div>
                <h3 className="text-xs font-medium tracking-widest uppercase text-charcoal">{title}</h3>
                <p className="text-xs text-taupe mt-1">{desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Delivery Options */}
          <section className="mb-20">
            <h2 className="font-serif text-3xl text-charcoal mb-8">Opcije Dostave</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-charcoal">
                    <th className="text-left py-3 pr-6 text-xs tracking-widest uppercase text-charcoal font-medium">Opcija</th>
                    <th className="text-left py-3 pr-6 text-xs tracking-widest uppercase text-charcoal font-medium">Rok</th>
                    <th className="text-left py-3 pr-6 text-xs tracking-widest uppercase text-charcoal font-medium">Cijena (iznad 500 KM)</th>
                    <th className="text-left py-3 text-xs tracking-widest uppercase text-charcoal font-medium">Cijena (ispod 500 KM)</th>
                  </tr>
                </thead>
                <tbody>
                  {deliveryOptions.map((opt) => (
                    <tr key={opt.type} className="border-b border-soft-gray">
                      <td className="py-4 pr-6 text-charcoal font-light">{opt.type}</td>
                      <td className="py-4 pr-6 text-charcoal/70 font-light">{opt.time}</td>
                      <td className="py-4 pr-6 text-gold font-light">{opt.price}</td>
                      <td className="py-4 text-charcoal/70 font-light">{opt.priceBelow}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 p-5 bg-pure-white border border-soft-gray">
              <p className="text-xs text-charcoal/60 font-light leading-relaxed">
                Dostava se vrši radnim danima od 08:00 do 20:00. Svaka narudžba se pakuje u naš signature pakovanje s ručno pisanom karticom. Za međunarodne dostave kontaktirajte nas za individualne cijene.
              </p>
            </div>
          </section>

          {/* Returns */}
          <section className="mb-20">
            <h2 className="font-serif text-3xl text-charcoal mb-4">Politika Povrata</h2>
            <p className="text-charcoal/70 font-light mb-10 leading-relaxed">
              Vaše zadovoljstvo nam je prioritet. Prihvatamo povrate unutar <strong>30 dana</strong> od primanja narudžbe. Artikal mora biti u originalnom, nekorištenom stanju s etiketama.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {returnSteps.map((step, i) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="border border-soft-gray p-6"
                >
                  <span className="text-xs font-medium text-gold tracking-widest">{step.num}</span>
                  <h3 className="font-serif text-xl text-charcoal mt-2 mb-2">{step.title}</h3>
                  <p className="text-sm text-charcoal/65 font-light leading-relaxed">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Exceptions */}
          <section className="mb-16 p-8 bg-charcoal">
            <h2 className="font-serif text-2xl text-cream mb-4">Izuzeci od povrata</h2>
            <ul className="space-y-2">
              {[
                'Artikli koji su nošeni, oprani ili oštećeni',
                'Rublje i intimni odjevni predmeti (iz higijenskih razloga)',
                'Prilagođene i posebne narudžbe',
                'Artikli bez originalnih etiketa',
              ].map((exc) => (
                <li key={exc} className="text-sm text-cream/70 font-light flex items-start gap-2">
                  <span className="w-1 h-1 bg-gold rounded-full mt-2 flex-shrink-0" />
                  {exc}
                </li>
              ))}
            </ul>
          </section>

          <div className="text-center">
            <p className="text-charcoal/60 font-light mb-4">Imate pitanja o dostavi ili povratu?</p>
            <Link to="/kontakt" className="inline-block border border-charcoal text-charcoal px-8 py-4 text-xs font-medium tracking-[0.2em] uppercase hover:bg-charcoal hover:text-white transition-colors">
              Kontaktirajte nas
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
