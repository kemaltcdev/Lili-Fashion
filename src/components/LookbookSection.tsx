import React from 'react';
import { motion } from 'framer-motion';
export function LookbookSection() {
  return (
    <section className="bg-charcoal text-cream overflow-hidden">
      <div className="flex flex-col md:flex-row min-h-[80vh]">
        {/* Image Area */}
        <div className="flex-1 relative min-h-[50vh] md:min-h-full overflow-hidden">
          <motion.div
            className="absolute inset-0 bg-gradient-to-tr from-[#2A2A2A] to-[#3A3A3A]"
            initial={{
              scale: 1.1
            }}
            whileInView={{
              scale: 1
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 1.5,
              ease: 'easeOut'
            }}>

            <img
              src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1200&q=80&auto=format&fit=crop"
              alt="Editorijalni modni lookbook"
              className="w-full h-full object-cover object-center" />

          </motion.div>
          {/* Subtle noise/texture overlay */}
          <div className="absolute inset-0 bg-black/10 mix-blend-overlay" />
        </div>

        {/* Text Content */}
        <div className="flex-1 flex items-center justify-center p-8 md:p-16 lg:p-24 relative">
          <motion.div
            className="max-w-md w-full"
            initial={{
              opacity: 0,
              y: 40
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true,
              margin: '-100px'
            }}
            transition={{
              duration: 0.8,
              ease: 'easeOut'
            }}>

            <span className="block text-xs font-medium tracking-[0.2em] text-gold mb-6 uppercase">
              Naša Filozofija
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-8 leading-tight">
              Umjetnost
              <br />
              Odijevanja
            </h2>
            <div className="space-y-6 text-cream/80 font-light leading-relaxed mb-10">
              <p>
                Pravi luksuz šapuće; nikad ne viče. Naše kolekcije rađaju se
                iz nepopustljive predanosti izuzetnom majstorstvu
                i bezvremenskim siluetama.
              </p>
              <p>
                Svaki komad je promišljeno dizajniran da nadilazi sezone,
                postajući dragocjena osnova garderobe moderne žene.
              </p>
            </div>
            <button className="border border-gold text-gold px-8 py-4 text-xs font-medium tracking-[0.2em] uppercase hover:bg-gold hover:text-charcoal transition-colors duration-300">
              Pogledaj Lookbook
            </button>
          </motion.div>
        </div>
      </div>
    </section>);

}