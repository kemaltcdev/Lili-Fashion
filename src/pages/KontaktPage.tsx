import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export function KontaktPage() {
  const [form, setForm] = useState({ ime: '', email: '', tema: '', poruka: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <Navbar />

      <main className="flex-grow pt-24">
        {/* Header */}
        <div className="bg-charcoal py-16 px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="block text-xs font-medium tracking-[0.2em] text-gold mb-4 uppercase">
              Kontaktirajte nas
            </span>
            <h1 className="font-serif text-4xl md:text-5xl text-cream">Tu smo za vas</h1>
            <p className="mt-4 text-cream/60 font-light max-w-md mx-auto">
              Rado ćemo odgovoriti na sva vaša pitanja i pomoći vam pronaći savršen komad.
            </p>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="font-serif text-3xl text-charcoal mb-10">Informacije</h2>
              <div className="space-y-8">
                {[
                  { icon: MapPin, title: 'Butik', lines: ['Ferhadija 15', '71000 Sarajevo', 'Bosna i Hercegovina'] },
                  { icon: Phone, title: 'Telefon', lines: ['+387 33 000 000', 'Pon–Pet: 09:00–20:00', 'Sub: 10:00–18:00'] },
                  { icon: Mail, title: 'Email', lines: ['info@lilifashion.ba', 'narudžbe@lilifashion.ba'] },
                  { icon: Clock, title: 'Radno Vrijeme', lines: ['Pon–Pet: 09:00–20:00', 'Subota: 10:00–18:00', 'Nedjelja: Zatvoreno'] },
                ].map(({ icon: Icon, title, lines }) => (
                  <div key={title} className="flex gap-5">
                    <div className="w-10 h-10 border border-soft-gray flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-gold" />
                    </div>
                    <div>
                      <h3 className="text-xs font-medium tracking-widest uppercase text-charcoal mb-2">{title}</h3>
                      {lines.map((line) => (
                        <p key={line} className="text-sm text-charcoal/70 font-light">{line}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div className="mt-12 aspect-video bg-soft-gray overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=800&q=80&auto=format&fit=crop"
                  alt="Lokacija butika"
                  className="w-full h-full object-cover"
                />
                <div className="flex items-center justify-center h-full bg-charcoal/10">
                  <span className="text-xs tracking-widest uppercase text-charcoal/50">Ferhadija 15, Sarajevo</span>
                </div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="font-serif text-3xl text-charcoal mb-10">Pošaljite Poruku</h2>

              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-16 border border-soft-gray"
                >
                  <div className="w-12 h-12 border border-gold mx-auto flex items-center justify-center mb-6">
                    <ArrowRight className="w-5 h-5 text-gold" />
                  </div>
                  <h3 className="font-serif text-2xl text-charcoal mb-3">Poruka primljena!</h3>
                  <p className="text-charcoal/60 font-light text-sm">
                    Javit ćemo vam se u roku od 24 sata.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-7">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                    <div>
                      <label className="block text-xs font-medium tracking-widest uppercase text-charcoal mb-2">Ime i prezime *</label>
                      <input name="ime" required value={form.ime} onChange={handleChange}
                        className="w-full border-b border-charcoal/30 bg-transparent py-3 text-charcoal placeholder-charcoal/40 focus:outline-none focus:border-gold transition-colors font-light text-sm"
                        placeholder="Ana Kovačević" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium tracking-widest uppercase text-charcoal mb-2">Email adresa *</label>
                      <input name="email" type="email" required value={form.email} onChange={handleChange}
                        className="w-full border-b border-charcoal/30 bg-transparent py-3 text-charcoal placeholder-charcoal/40 focus:outline-none focus:border-gold transition-colors font-light text-sm"
                        placeholder="ana@email.com" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium tracking-widest uppercase text-charcoal mb-2">Tema *</label>
                    <select name="tema" required value={form.tema} onChange={handleChange}
                      className="w-full border-b border-charcoal/30 bg-transparent py-3 text-charcoal focus:outline-none focus:border-gold transition-colors font-light text-sm">
                      <option value="">Odaberite temu</option>
                      {['Pitanje o proizvodu', 'Narudžba i dostava', 'Povrat i zamjena', 'Posebna narudžba', 'Saradnja', 'Ostalo'].map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium tracking-widest uppercase text-charcoal mb-2">Vaša poruka *</label>
                    <textarea name="poruka" required value={form.poruka}
                      onChange={(e) => setForm((prev) => ({ ...prev, poruka: e.target.value }))}
                      rows={5}
                      className="w-full border-b border-charcoal/30 bg-transparent py-3 text-charcoal placeholder-charcoal/40 focus:outline-none focus:border-gold transition-colors font-light text-sm resize-none"
                      placeholder="Kako vam možemo pomoći?" />
                  </div>

                  <button type="submit"
                    className="flex items-center gap-2 bg-charcoal text-white px-10 py-4 text-xs font-medium tracking-[0.2em] uppercase hover:bg-gold transition-colors duration-300">
                    Pošaljite poruku
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
