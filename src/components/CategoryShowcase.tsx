import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const categories = [
{
  name: 'Bunde',
  slug: 'bunde',
  className: 'col-span-1 md:col-span-6 row-span-2 aspect-[3/4] md:aspect-auto',
  gradient: 'from-stone-300 to-amber-100/40',
  image: 'https://images.unsplash.com/photo-1520975916090-3105956dac38?w=800&q=80&auto=format&fit=crop'
},
{
  name: 'Kaputi',
  slug: 'kaputi',
  className: 'col-span-1 md:col-span-6 row-span-2 aspect-[3/4] md:aspect-auto',
  gradient: 'from-amber-50 to-stone-200',
  image: 'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=800&q=80&auto=format&fit=crop'
},
{
  name: 'Jakne',
  slug: 'jakne',
  className: 'col-span-1 md:col-span-4 row-span-1 aspect-square',
  gradient: 'from-stone-200 to-stone-300',
  image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=800&q=80&auto=format&fit=crop'
},
{
  name: 'Kožne Jakne',
  slug: 'kozne-jakne',
  className: 'col-span-1 md:col-span-4 row-span-1 aspect-square',
  gradient: 'from-stone-300 to-amber-100/40',
  image: 'https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=800&q=80&auto=format&fit=crop'
},
{
  name: 'Prirodno Krzno',
  slug: 'prirodno-krzno',
  className: 'col-span-1 md:col-span-4 row-span-1 aspect-square',
  gradient: 'from-amber-100/50 to-stone-200',
  image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&q=80&auto=format&fit=crop'
}];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
};

export function CategoryShowcase() {
  return (
    <section className="py-24 md:py-32 bg-pure-white px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-center mb-16">
          <div className="h-[1px] w-12 md:w-24 bg-soft-gray" />
          <h2 className="mx-6 text-sm md:text-base font-medium tracking-[0.2em] text-charcoal uppercase">
            Kupuj po Kategoriji
          </h2>
          <div className="h-[1px] w-12 md:w-24 bg-soft-gray" />
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-[repeat(4,minmax(250px,1fr))] gap-4 md:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {categories.map((cat) => (
            <motion.div
              key={cat.name}
              variants={itemVariants}
              className={`relative group overflow-hidden cursor-pointer ${cat.className}`}
            >
              <Link to={`/kolekcije/${cat.slug}`} className="block w-full h-full">
                {/* Background */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${cat.gradient} transition-transform duration-700 ease-out group-hover:scale-105`}
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-charcoal/20 group-hover:bg-charcoal/40 transition-colors duration-500" />

                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="transform transition-transform duration-500 group-hover:-translate-y-2">
                    <h3 className="font-serif text-3xl md:text-4xl text-white mb-2 drop-shadow-md">
                      {cat.name}
                    </h3>
                    <span className="text-xs font-medium tracking-widest uppercase text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center">
                      Kupi Sada <span className="ml-2">→</span>
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
