import React from 'react';
import { motion } from 'framer-motion';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

const values = [
  {
    title: 'Zanatstvo',
    desc: 'Svaki komad izrađuje tim majstora sa decenijama iskustva. Ručni šavovi, precizni krojem i pažnja prema svakom detalju — to je naša zavjet kvaliteta.',
  },
  {
    title: 'Održivost',
    desc: 'Biramo materijale etičkim porijeklom, smanjujemo otpad i radimo sa partnerima koji dijele naše vrijednosti. Moda koja nije na štetu planete.',
  },
  {
    title: 'Bezvremenost',
    desc: 'Ne pratimo trendove — kreiramo komade koji nadilaze sezone. Investicija u Lili Fashion je investicija u garderobu koja traje godinama.',
  },
];

const team = [
  {
    name: 'Amira Kovačević',
    role: 'Kreativna Direktorica',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&q=80&auto=format&fit=crop',
  },
  {
    name: 'Lejla Hasanović',
    role: 'Voditeljica Dizajna',
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&q=80&auto=format&fit=crop',
  },
  {
    name: 'Sara Begović',
    role: 'Voditeljica Prodaje',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=80&auto=format&fit=crop',
  },
];

export function ONamaPage() {
  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <Navbar />

      <main className="flex-grow pt-24">
        {/* Hero */}
        <section className="relative min-h-[60vh] flex items-end overflow-hidden bg-charcoal">
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.05 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5 }}
          >
            <img
              src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1400&q=80&auto=format&fit=crop"
              alt="Lili Fashion atelier"
              className="w-full h-full object-cover object-center opacity-50"
            />
          </motion.div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <span className="block text-xs font-medium tracking-[0.2em] text-gold mb-4 uppercase">
                Naša Priča
              </span>
              <h1 className="font-serif text-5xl md:text-7xl text-cream leading-tight">
                Rađeni s Ljubavlju,<br />Nošeni s Ponosom
              </h1>
            </motion.div>
          </div>
        </section>

        {/* Story */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-cream">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="block text-xs font-medium tracking-[0.2em] text-taupe mb-6 uppercase">
                Od 2015. godine
              </span>
              <h2 className="font-serif text-4xl text-charcoal mb-8 leading-tight">
                Atelier koji je ponikao iz strasti prema savršenstvu
              </h2>
              <div className="space-y-5 text-charcoal/70 font-light leading-relaxed">
                <p>
                  Lili Fashion je osnovala Amira Kovačević 2015. godine u srcu Sarajeva, s vizijom stvaranja mode koja spaja bosansku dušu s pariskom elegancijom.
                </p>
                <p>
                  Počelo je kao mali atelier u Baščaršiji gdje su vješte ruke majstora krojačkog zanata davale život idejama. Danas, deceniju kasnije, Lili Fashion je sinonim za luksuznu ženstvenost i bezvremenski stil.
                </p>
                <p>
                  Svaki komad prolazi kroz ruke naših krojačica koje unose srce i dušu u svaki šav. Koristimo isključivo materijale premium kvaliteta — svilu iz Liona, kašmir iz Mongolije, kožu iz Italije.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1520975916090-3105956dac38?w=800&q=80&auto=format&fit=crop"
                  alt="Lili Fashion atelier"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-gold p-8 hidden lg:block">
                <p className="font-serif text-4xl text-white">10+</p>
                <p className="text-white/80 text-xs tracking-widest uppercase mt-1">Godina iskustva</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Values */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-charcoal">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="block text-xs font-medium tracking-[0.2em] text-gold mb-4 uppercase">
                Naše Vrijednosti
              </span>
              <h2 className="font-serif text-4xl text-cream">Šta nas čini posebnim</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.6 }}
                  className="border-t border-cream/20 pt-8"
                >
                  <h3 className="font-serif text-2xl text-cream mb-4">{v.title}</h3>
                  <p className="text-cream/60 font-light leading-relaxed text-sm">{v.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Numbers */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-pure-white border-t border-soft-gray">
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: '10+', label: 'Godina iskustva' },
              { num: '2.500+', label: 'Zadovoljnih klijentica' },
              { num: '120+', label: 'Unikatnih kreacija' },
              { num: '100%', label: 'Ručni rad' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <p className="font-serif text-5xl text-charcoal mb-2">{stat.num}</p>
                <p className="text-xs tracking-widest uppercase text-taupe">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-cream">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="block text-xs font-medium tracking-[0.2em] text-taupe mb-4 uppercase">
                Naš Tim
              </span>
              <h2 className="font-serif text-4xl text-charcoal">Žene iza Lili Fashion</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {team.map((member, i) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="text-center group"
                >
                  <div className="aspect-[3/4] overflow-hidden mb-5">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="font-serif text-xl text-charcoal">{member.name}</h3>
                  <p className="text-xs tracking-widest uppercase text-taupe mt-1">{member.role}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
