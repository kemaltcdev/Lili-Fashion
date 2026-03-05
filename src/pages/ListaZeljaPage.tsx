import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, X, ShoppingBag } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

export function ListaZeljaPage() {
  const { items, toggleItem } = useWishlist();
  const { addItem } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-cream flex flex-col">
        <Navbar />
        <main className="flex-grow flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-md"
          >
            <Heart className="w-16 h-16 text-soft-gray mx-auto mb-6" strokeWidth={1} />
            <h1 className="font-serif text-3xl text-charcoal mb-4">Lista Želja je Prazna</h1>
            <p className="text-charcoal/60 font-light mb-8">
              Sačuvajte artikle koji vam se sviđaju i pronađite ih ovdje.
            </p>
            <Link
              to="/kolekcije"
              className="inline-block bg-charcoal text-white px-8 py-4 text-xs font-medium tracking-[0.2em] uppercase hover:bg-gold transition-colors duration-300"
            >
              Istraži Kolekciju
            </Link>
          </motion.div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <Navbar />

      <main className="flex-grow pt-24">
        <div className="bg-charcoal py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="font-serif text-4xl text-cream">Lista Želja</h1>
            <p className="mt-2 text-cream/60 text-sm font-light">
              {items.length} {items.length === 1 ? 'artikal' : 'artikala'}
            </p>
          </div>
        </div>

        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-pure-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-14">
              {items.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.07 }}
                  className="group"
                >
                  <div className="relative aspect-[3/4] overflow-hidden mb-3 bg-soft-gray">
                    <Link to={`/proizvod/${product.id}`}>
                      <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient} transition-transform duration-700 group-hover:scale-105`}>
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover object-center" />
                      </div>
                    </Link>

                    {/* Remove */}
                    <button
                      onClick={() => toggleItem(product)}
                      className="absolute top-3 right-3 p-2 bg-white/80 opacity-0 group-hover:opacity-100 transition-all hover:bg-white"
                      aria-label="Ukloni iz liste"
                    >
                      <X className="w-4 h-4 text-charcoal" />
                    </button>

                    {/* Add to cart */}
                    <div className="absolute bottom-0 left-0 w-full p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <button
                        onClick={() => addItem(product, product.sizes[0])}
                        className="w-full bg-white/95 text-charcoal py-2.5 text-[10px] font-medium tracking-widest uppercase flex items-center justify-center gap-2 hover:bg-charcoal hover:text-white transition-colors"
                      >
                        <ShoppingBag className="w-3 h-3" />
                        Dodaj u korpu
                      </button>
                    </div>
                  </div>

                  <Link to={`/proizvod/${product.id}`}>
                    <h3 className="font-serif text-base text-charcoal mb-1">{product.name}</h3>
                    <span className="text-sm text-taupe">{product.price}</span>
                  </Link>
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
