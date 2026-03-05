import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

const faqGroups = [
  {
    category: 'Narudžbe',
    items: [
      { q: 'Kako naručiti?', a: 'Odaberite željeni artikal, veličinu i kliknite "Dodaj u korpu". Zatim pratite korake za kasu — unos adrese i podataka o plaćanju.' },
      { q: 'Mogu li izmijeniti ili otkazati narudžbu?', a: 'Narudžbu možete otkazati u roku od 2 sata od potvrde. Nakon toga, artikal je u procesu pripreme i otkazivanje nije moguće. Kontaktirajte nas na info@lilifashion.ba.' },
      { q: 'Da li dobijam potvrdu narudžbe?', a: 'Da, automatski šaljemo potvrdu na vašu email adresu čim narudžba bude obrađena.' },
      { q: 'Koji načini plaćanja su dostupni?', a: 'Prihvatamo sve glavne kreditne kartice (Visa, Mastercard, American Express), plaćanje pri preuzimanju i bankovni transfer za veće narudžbe.' },
    ],
  },
  {
    category: 'Dostava',
    items: [
      { q: 'Koliko traje dostava?', a: 'Standardna dostava traje 2–4 radna dana. Express dostava (24–48h) dostupna je uz doplatu od 35 KM.' },
      { q: 'Koliko košta dostava?', a: 'Dostava je besplatna za narudžbe iznad 500 KM. Za narudžbe ispod 500 KM, cijena dostave je 15 KM.' },
      { q: 'Da li dostavljate izvan BiH?', a: 'Da, dostavljamo u Hrvatsku, Srbiju, Crnu Goru i Sloveniju. Troškovi dostave variraju ovisno o zemlji.' },
      { q: 'Kako mogu pratiti moju narudžbu?', a: 'Po otpremi narudžbe, primit ćete email s brojem za praćenje pošiljke. Pratite status direktno na web stranici kurirske službe.' },
    ],
  },
  {
    category: 'Povrati i zamjene',
    items: [
      { q: 'Koji je rok za povrat?', a: 'Prihvatamo povrate unutar 30 dana od primanja narudžbe, pod uslovom da je artikal u originalnom stanju s etiketama.' },
      { q: 'Kako inicirati povrat?', a: 'Kontaktirajte nas na info@lilifashion.ba s brojem narudžbe i razlogom povrata. Poslat ćemo vam uputu i adresu za vraćanje.' },
      { q: 'Da li su troškovi povrata besplatni?', a: 'Da, troškove povrata snosimo mi za sve narudžbe unutar BiH.' },
      { q: 'Kada mogu očekivati povrat novca?', a: 'Po primanju i pregledu vraćenog artikla (3–5 radnih dana), povrat sredstava se procesira u roku od 5–10 radnih dana.' },
    ],
  },
  {
    category: 'Proizvodi i veličine',
    items: [
      { q: 'Kako odabrati pravu veličinu?', a: 'Koristite naš vodič za veličine dostupan na svakoj stranici artikla. Ako niste sigurni između dvije veličine, preporučujemo veću.' },
      { q: 'Od čega su izrađeni vaši proizvodi?', a: 'Koristimo isključivo premium materijale: kašmir iz Mongolije, svilu iz Kine i Liona, kožu iz Italije i vunu iz Britanije. Svaki artikal ima detaljan opis materijala.' },
      { q: 'Da li su artikli dostupni na zalihama?', a: 'Naši artikli su limitirani i mogu se rasprodati. Preporučujemo brzu kupovinu ako vidite željeni artikal. Za obavještenje o ponovi dostupnosti, kontaktirajte nas.' },
    ],
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-soft-gray">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center py-5 text-left group"
      >
        <span className="text-sm font-light text-charcoal group-hover:text-gold transition-colors pr-8">{q}</span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3 }}>
          <ChevronDown className="w-4 h-4 text-taupe flex-shrink-0" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-sm text-charcoal/65 font-light leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQPage() {
  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <Navbar />

      <main className="flex-grow pt-24">
        <div className="bg-charcoal py-16 px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="block text-xs font-medium tracking-[0.2em] text-gold mb-4 uppercase">Pomoć</span>
            <h1 className="font-serif text-4xl md:text-5xl text-cream">Česta Pitanja</h1>
          </motion.div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          {faqGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: gi * 0.1 }}
              className="mb-14"
            >
              <h2 className="font-serif text-2xl text-charcoal mb-6 pb-4 border-b border-charcoal/20">
                {group.category}
              </h2>
              <div>
                {group.items.map((item) => (
                  <FAQItem key={item.q} q={item.q} a={item.a} />
                ))}
              </div>
            </motion.div>
          ))}

          {/* CTA */}
          <div className="text-center mt-16 p-10 bg-pure-white border border-soft-gray">
            <h3 className="font-serif text-2xl text-charcoal mb-3">Niste pronašli odgovor?</h3>
            <p className="text-charcoal/60 font-light mb-6">Naš tim je spreman odgovoriti na sva vaša pitanja.</p>
            <Link
              to="/kontakt"
              className="inline-block bg-charcoal text-white px-8 py-4 text-xs font-medium tracking-[0.2em] uppercase hover:bg-gold transition-colors"
            >
              Kontaktirajte nas
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
