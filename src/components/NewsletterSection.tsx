import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
export function NewsletterSection() {
  return (
    <section className="py-24 md:py-32 bg-cream px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.8
          }}>

          <h2 className="font-serif text-3xl md:text-4xl text-charcoal mb-4">
            Pridružite se Lili Fashion
          </h2>
          <p className="text-charcoal/70 mb-10 font-light">
            Budite prvi koji otkriva nove kolekcije, ekskluzivne događaje i
            privatne ponude.
          </p>

          <form
            className="flex flex-col sm:flex-row items-center justify-center max-w-md mx-auto relative group"
            onSubmit={(e) => e.preventDefault()}>

            <input
              type="email"
              placeholder="Email adresa"
              className="w-full bg-transparent border-b border-charcoal/30 py-3 px-0 text-charcoal placeholder-charcoal/50 focus:outline-none focus:border-charcoal transition-colors font-light"
              required />

            <button
              type="submit"
              className="mt-6 sm:mt-0 sm:absolute sm:right-0 sm:bottom-3 text-xs font-medium tracking-widest uppercase text-gold hover:text-charcoal transition-colors flex items-center">

              Pretplatite se
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </form>
        </motion.div>
      </div>
    </section>);

}