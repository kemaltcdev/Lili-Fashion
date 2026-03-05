import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col md:flex-row pt-20 md:pt-0">
      {/* Left Content */}
      <div className="flex-1 flex items-center justify-center p-8 md:p-16 lg:p-24 bg-cream z-10">
        <div className="max-w-xl w-full">
          <motion.div
            initial={{
              opacity: 0,
              y: 30
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.8,
              ease: 'easeOut'
            }}>

            <span className="block text-xs md:text-sm font-medium tracking-[0.2em] text-taupe mb-6 uppercase">
              Jesen / Zima 2026
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-charcoal leading-[1.1] mb-8 tracking-tight">
              Zimska
              <br />
              Kolekcija
            </h1>
            <p className="text-base md:text-lg text-charcoal/70 mb-10 max-w-md font-light leading-relaxed">
              Bezvremenski stil, redefiniran za modernu ženu. Otkrijte komade
              izrađene s nepopustljivom pažnjom prema detaljima.
            </p>
            <Link
              to="/kolekcije"
              className="inline-block bg-gold text-white px-8 py-4 text-xs font-medium tracking-[0.2em] uppercase hover:bg-charcoal transition-colors duration-300">
              Istraži Kolekciju
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Right Image Area (Gradient Placeholder) */}
      <div className="flex-1 min-h-[50vh] md:min-h-screen relative overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-stone-200 via-amber-100/50 to-stone-300"
          initial={{
            scale: 1.05,
            opacity: 0
          }}
          animate={{
            scale: 1,
            opacity: 1
          }}
          transition={{
            duration: 1.2,
            ease: 'easeOut'
          }}>

          <img
            src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1200&q=80&auto=format&fit=crop"
            alt="Elegantna žena u zimskoj modi"
            className="w-full h-full object-cover object-center" />

        </motion.div>
        {/* Subtle overlay for texture */}
        <div className="absolute inset-0 bg-charcoal/5 mix-blend-multiply" />
      </div>
    </section>);

}