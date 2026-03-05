import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export function PotvrдаPage() {
  const { state } = useLocation() as {
    state: { orderNumber?: string; email?: string; ime?: string } | null;
  };

  const orderNumber = state?.orderNumber || 'LF-' + Math.floor(100000 + Math.random() * 900000);
  const email = state?.email || 'vas@email.com';
  const ime = state?.ime || '';

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <Navbar />

      <main className="flex-grow pt-24 flex items-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            {/* Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.2 }}
              className="w-20 h-20 mx-auto mb-8 flex items-center justify-center"
            >
              <CheckCircle className="w-20 h-20 text-gold" strokeWidth={1} />
            </motion.div>

            <span className="block text-xs font-medium tracking-[0.2em] text-taupe mb-4 uppercase">
              Narudžba potvrđena
            </span>
            <h1 className="font-serif text-4xl md:text-5xl text-charcoal mb-6">
              Hvala{ime ? `, ${ime}` : ''}!
            </h1>
            <p className="text-charcoal/70 font-light leading-relaxed mb-4">
              Vaša narudžba je uspješno primljena. Potvrdu ćemo poslati na{' '}
              <span className="text-charcoal font-medium">{email}</span>.
            </p>

            {/* Order number */}
            <div className="inline-block border border-soft-gray px-8 py-5 my-8">
              <p className="text-xs tracking-[0.2em] uppercase text-taupe mb-2">Broj narudžbe</p>
              <p className="font-serif text-2xl text-charcoal">{orderNumber}</p>
            </div>

            <p className="text-sm text-charcoal/60 font-light mb-10">
              Očekujte dostavu za{' '}
              <span className="text-charcoal">2–4 radna dana</span>.
              Pratite status narudžbe putem e-maila.
            </p>

            {/* What's next */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12 text-left">
              {[
                { step: '01', title: 'Priprema', desc: 'Naš tim priprema vaše artikle s posebnom pažnjom.' },
                { step: '02', title: 'Pakovanje', desc: 'Svaki artikal je pakovana u signature Lili Fashion ambalažu.' },
                { step: '03', title: 'Dostava', desc: 'Kurirska služba preuzima narudžbu i dostavlja vam.' },
              ].map((item) => (
                <div key={item.step} className="bg-pure-white p-5 border border-soft-gray">
                  <span className="text-xs font-medium text-gold tracking-widest">{item.step}</span>
                  <h3 className="font-serif text-lg text-charcoal mt-2 mb-1">{item.title}</h3>
                  <p className="text-xs text-charcoal/60 font-light leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/kolekcije"
                className="inline-flex items-center justify-center gap-2 bg-charcoal text-white px-8 py-4 text-xs font-medium tracking-[0.2em] uppercase hover:bg-gold transition-colors duration-300"
              >
                Nastavi kupovinu
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/"
                className="inline-flex items-center justify-center px-8 py-4 border border-charcoal text-xs font-medium tracking-[0.2em] uppercase text-charcoal hover:bg-charcoal hover:text-white transition-colors duration-300"
              >
                Početna stranica
              </Link>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
