import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

const sizeCharts = {
  tops: {
    title: 'Gornji Odjevni Predmeti',
    headers: ['Veličina', 'EU', 'Grudi (cm)', 'Struk (cm)', 'Bokovi (cm)'],
    rows: [
      ['XS', '34', '80–83', '60–63', '86–89'],
      ['S', '36', '84–87', '64–67', '90–93'],
      ['M', '38', '88–91', '68–71', '94–97'],
      ['L', '40', '92–95', '72–75', '98–101'],
      ['XL', '42', '96–99', '76–79', '102–105'],
    ],
  },
  bottoms: {
    title: 'Donji Odjevni Predmeti',
    headers: ['Veličina', 'EU', 'Struk (cm)', 'Bokovi (cm)', 'Dužina (cm)'],
    rows: [
      ['XS', '34', '60–63', '86–89', '100'],
      ['S', '36', '64–67', '90–93', '101'],
      ['M', '38', '68–71', '94–97', '102'],
      ['L', '40', '72–75', '98–101', '103'],
      ['XL', '42', '76–79', '102–105', '104'],
    ],
  },
  outerwear: {
    title: 'Kaputi i Jakne',
    headers: ['Veličina', 'EU', 'Grudi (cm)', 'Ramena (cm)', 'Dužina (cm)'],
    rows: [
      ['XS', '34', '84–87', '37–38', '95'],
      ['S', '36', '88–91', '39–40', '97'],
      ['M', '38', '92–95', '41–42', '99'],
      ['L', '40', '96–99', '43–44', '101'],
      ['XL', '42', '100–103', '45–46', '103'],
    ],
  },
};

const howToMeasure = [
  { title: 'Grudi', desc: 'Izmjerite horizontalno oko najšireg dijela grudi, držeći metar paralelno s podom.' },
  { title: 'Struk', desc: 'Izmjerite horizontalno oko najužeg dijela struka, obično 2–3 cm iznad pupka.' },
  { title: 'Bokovi', desc: 'Izmjerite horizontalno oko najšireg dijela bokova, obično 20 cm ispod struka.' },
  { title: 'Ramena', desc: 'Izmjerite od jedne do druge tačke ramena, preko leđa.' },
];

export function VelicineGuidePage() {
  const [activeChart, setActiveChart] = useState<keyof typeof sizeCharts>('tops');

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <Navbar />

      <main className="flex-grow pt-24">
        <div className="bg-charcoal py-16 px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="block text-xs font-medium tracking-[0.2em] text-gold mb-4 uppercase">Pomoć</span>
            <h1 className="font-serif text-4xl md:text-5xl text-cream">Vodič za Veličine</h1>
            <p className="mt-4 text-cream/60 font-light max-w-md mx-auto">
              Pronaðite svoju savršenu veličinu uz naše detaljne tabele mjerenja.
            </p>
          </motion.div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

          {/* Tips */}
          <div className="bg-pure-white border border-soft-gray p-6 mb-12">
            <p className="text-sm text-charcoal/70 font-light leading-relaxed">
              <span className="font-medium text-charcoal">Savjet:</span> Ako ste između dvije veličine, preporučujemo odabir veće. Za artikle od stretchable materijala, odaberite manju veličinu. Za kapute i jakne, uzmite u obzir da li ćete ispod nositi džemper.
            </p>
          </div>

          {/* Chart tabs */}
          <div className="flex border-b border-soft-gray mb-10">
            {(Object.keys(sizeCharts) as Array<keyof typeof sizeCharts>).map((key) => (
              <button
                key={key}
                onClick={() => setActiveChart(key)}
                className={`px-6 py-4 text-xs tracking-widest uppercase transition-colors border-b-2 ${
                  activeChart === key ? 'border-charcoal text-charcoal' : 'border-transparent text-taupe hover:text-charcoal'
                }`}
              >
                {key === 'tops' ? 'Gornji dio' : key === 'bottoms' ? 'Donji dio' : 'Kaputi'}
              </button>
            ))}
          </div>

          {/* Size table */}
          <motion.div
            key={activeChart}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mb-16"
          >
            <h2 className="font-serif text-2xl text-charcoal mb-6">{sizeCharts[activeChart].title}</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-charcoal">
                    {sizeCharts[activeChart].headers.map((h) => (
                      <th key={h} className="text-left py-3 px-4 text-xs tracking-widest uppercase text-cream font-medium">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sizeCharts[activeChart].rows.map((row, i) => (
                    <tr
                      key={row[0]}
                      className={`border-b border-soft-gray ${i % 2 === 0 ? 'bg-pure-white' : 'bg-cream/50'}`}
                    >
                      {row.map((cell, j) => (
                        <td key={j} className={`py-3 px-4 ${j === 0 ? 'font-medium text-charcoal' : 'text-charcoal/70 font-light'}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* How to measure */}
          <section>
            <h2 className="font-serif text-2xl text-charcoal mb-8">Kako se mjeri</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {howToMeasure.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="w-8 h-8 border border-gold flex items-center justify-center flex-shrink-0 text-xs font-medium text-gold">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <div>
                    <h3 className="text-xs font-medium tracking-widest uppercase text-charcoal mb-2">{item.title}</h3>
                    <p className="text-sm text-charcoal/65 font-light leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Note */}
          <div className="mt-14 p-6 border border-soft-gray">
            <p className="text-sm text-charcoal/60 font-light leading-relaxed">
              Sve mjere su aproksimativne. Kroj može varirati od artikla do artikla. Ako imate posebnih pitanja o veličini određenog artikla, kontaktirajte naš tim koji će vam rado pomoći u odabiru.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
