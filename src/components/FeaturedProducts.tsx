import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';

export function FeaturedProducts() {
  return (
    <section className="py-24 md:py-32 bg-cream px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <h2 className="font-serif text-3xl md:text-4xl text-charcoal">
            Odabrano Za Vas
          </h2>
          <a
            href="#"
            className="hidden md:inline-block text-xs font-medium tracking-widest uppercase text-charcoal hover:text-gold transition-colors border-b border-charcoal hover:border-gold pb-1">

            Pogledaj Sve
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {products.map((product, index) =>
          <motion.div
            key={product.id}
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true,
              margin: '-50px'
            }}
            transition={{
              duration: 0.6,
              delay: index * 0.1
            }}
            className="group cursor-pointer">

            <Link to={`/proizvod/${product.id}`}>
              {/* Image Container */}
              <div className="relative aspect-[3/4] overflow-hidden mb-4 bg-soft-gray">
                <div
                className={`absolute inset-0 bg-gradient-to-br ${product.gradient} transition-transform duration-700 ease-out group-hover:scale-105`}>

                  <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover object-center" />

                </div>

                {/* Hover Actions */}
                <div className="absolute inset-0 bg-charcoal/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <button className="absolute top-4 right-4 p-2 rounded-full bg-white/80 text-charcoal opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:text-gold transform translate-y-2 group-hover:translate-y-0">
                  <Heart className="w-4 h-4" />
                </button>

                <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
                  <span className="block w-full bg-white/95 backdrop-blur-sm text-charcoal py-3 text-xs font-medium tracking-widest uppercase text-center hover:bg-charcoal hover:text-white transition-colors">
                    Brzi Pregled
                  </span>
                </div>
              </div>

              {/* Product Info */}
              <div className="flex flex-col">
                <h3 className="font-serif text-lg text-charcoal mb-1">
                  {product.name}
                </h3>
                <span className="text-sm text-taupe">{product.price}</span>
              </div>
            </Link>
          </motion.div>
          )}
        </div>

        <div className="mt-12 text-center md:hidden">
          <a
            href="#"
            className="inline-block text-xs font-medium tracking-widest uppercase text-charcoal border-b border-charcoal pb-1">

            Pogledaj Sve
          </a>
        </div>
      </div>
    </section>);

}
