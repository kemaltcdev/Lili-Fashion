import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

const stories = [
  {
    season: 'Jesen / Zima 2026',
    title: 'Zimska Kolekcija',
    subtitle: 'Toplina susreće eleganciju',
    desc: 'Ova sezona slavi raskoš materijala i snagu jednostavnosti. Kašmir, koža i svileni sateni u toplim zemlja-tonovima.',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1200&q=80&auto=format&fit=crop',
    products: [
      { id: 1, name: 'Kašmir Ogrtač', image: 'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=400&q=80' },
      { id: 5, name: 'Kožna Moto Jakna', image: 'https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=400&q=80' },
      { id: 3, name: 'Svilena Večernja Haljina', image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&q=80' },
    ],
  },
  {
    season: 'Posebna Edicija',
    title: 'Atelier Collection',
    subtitle: 'Ručno izrada, srčano nošena',
    desc: 'Limitirana kolekcija u kojoj svaki komad nosi potpis krojačice. Jedinstven i nenadomjestiv.',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1200&q=80&auto=format&fit=crop',
    products: [
      { id: 2, name: 'Srebrna Lisica Bunda', image: 'https://images.unsplash.com/photo-1520975916090-3105956dac38?w=400&q=80' },
      { id: 6, name: 'Sako od Bouclé Tkanine', image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=400&q=80' },
      { id: 4, name: 'Midi Haljina od Tvida', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=80' },
    ],
  },
  {
    season: 'Proljeće / Ljeto 2026',
    title: 'Ljetna Priča',
    subtitle: 'Lakoća i sloboda',
    desc: 'Svilene košulje, lagane palazzo hlače i elegantne haljine koje prate svaki pokret.',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=1200&q=80&auto=format&fit=crop',
    products: [
      { id: 9, name: 'Svilena Košulja Oversize', image: 'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=400&q=80' },
      { id: 8, name: 'Palazzo Hlače od Krep Svile', image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&q=80' },
      { id: 10, name: 'Pamučna Košulja sa Volanima', image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&q=80' },
    ],
  },
];

export function LookbookPage() {
  const [activeStory, setActiveStory] = useState(0);

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <Navbar />

      <main className="flex-grow pt-24">
        {/* Hero */}
        <section className="bg-charcoal py-20 px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="block text-xs font-medium tracking-[0.2em] text-gold mb-4 uppercase">
              Lili Fashion
            </span>
            <h1 className="font-serif text-5xl md:text-6xl text-cream">Lookbook</h1>
            <p className="mt-4 text-cream/60 font-light max-w-md mx-auto">
              Sezonske priče ispričane kroz odjeću. Pronađite svoju estetiku.
            </p>
          </motion.div>
        </section>

        {/* Story Tabs */}
        <div className="border-b border-soft-gray bg-pure-white px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto flex overflow-x-auto hide-scrollbar">
            {stories.map((story, i) => (
              <button
                key={story.season}
                onClick={() => setActiveStory(i)}
                className={`flex-shrink-0 px-6 py-5 text-xs tracking-widest uppercase transition-colors border-b-2 ${
                  activeStory === i
                    ? 'border-charcoal text-charcoal'
                    : 'border-transparent text-taupe hover:text-charcoal'
                }`}
              >
                {story.season}
              </button>
            ))}
          </div>
        </div>

        {/* Active Story */}
        {stories.map((story, i) =>
          activeStory === i ? (
            <motion.div
              key={story.season}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {/* Full bleed image */}
              <div className="relative h-[60vh] md:h-[80vh] overflow-hidden">
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 w-full">
                  <span className="block text-xs font-medium tracking-[0.2em] text-gold mb-3 uppercase">
                    {story.season}
                  </span>
                  <h2 className="font-serif text-5xl md:text-6xl text-cream mb-3">{story.title}</h2>
                  <p className="text-cream/80 font-light italic">{story.subtitle}</p>
                </div>
              </div>

              {/* Description */}
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="max-w-2xl">
                  <p className="text-lg text-charcoal/70 font-light leading-relaxed">{story.desc}</p>
                </div>
              </div>

              {/* Story Products */}
              <div className="bg-pure-white py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                  <h3 className="font-serif text-2xl text-charcoal mb-10">Iz ove priče</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {story.products.map((p) => (
                      <Link key={p.id} to={`/proizvod/${p.id}`} className="group">
                        <div className="aspect-[3/4] overflow-hidden mb-3">
                          <img
                            src={p.image}
                            alt={p.name}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <h4 className="font-serif text-base text-charcoal">{p.name}</h4>
                          <ArrowRight className="w-4 h-4 text-gold opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-10">
                    <Link
                      to="/kolekcije"
                      className="inline-flex items-center gap-2 text-xs font-medium tracking-widest uppercase text-charcoal hover:text-gold transition-colors border-b border-charcoal hover:border-gold pb-1"
                    >
                      Pogledaj cijelu kolekciju
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : null
        )}
      </main>

      <Footer />
    </div>
  );
}
