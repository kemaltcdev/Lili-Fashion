import React, { useState, useMemo, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, SlidersHorizontal, X, ArrowUpDown } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { products, categories } from '../data/products';
import { useWishlist } from '../context/WishlistContext';

const sortOptions = [
  { label: 'Preporučeno', value: 'default' },
  { label: 'Cijena: niža → viša', value: 'price-asc' },
  { label: 'Cijena: viša → niža', value: 'price-desc' },
  { label: 'Novo u ponudi', value: 'new' },
];

const allCategories = [{ name: 'Sve kategorije', slug: 'sve' }, ...categories];

export function KolekcijePage() {
  const { kategorija } = useParams<{ kategorija?: string }>();
  const { toggleItem, isWishlisted } = useWishlist();

  const [selectedCategory, setSelectedCategory] = useState(kategorija || 'sve');
  const [sortBy, setSortBy] = useState('default');
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // sync URL param → state
  useEffect(() => {
    setSelectedCategory(kategorija || 'sve');
  }, [kategorija]);

  const activeCategoryName = useMemo(
    () => allCategories.find((c) => c.slug === selectedCategory)?.name || 'Kolekcija',
    [selectedCategory]
  );

  const filtered = useMemo(() => {
    let list =
      selectedCategory === 'sve'
        ? products
        : products.filter((p) => p.categorySlug === selectedCategory);
    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.priceValue - b.priceValue);
    else if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.priceValue - a.priceValue);
    else if (sortBy === 'new') list = [...list].filter((p) => p.isNew);
    return list;
  }, [selectedCategory, sortBy]);

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <Navbar />

      <main className="flex-grow pt-24">
        {/* ── Slim breadcrumb ─────────────────────────────────── */}
        <div className="border-b border-soft-gray px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto flex items-center justify-between py-3">
            <nav className="flex items-center gap-2 text-[11px] tracking-widest uppercase text-taupe">
              <Link to="/" className="hover:text-gold transition-colors">Početna</Link>
              <span>/</span>
              <span className="text-charcoal">{activeCategoryName}</span>
            </nav>

            <div className="flex items-center gap-5">
              {/* Toggle sidebar — desktop only */}
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="hidden lg:flex items-center gap-1.5 text-[11px] tracking-widest uppercase text-charcoal hover:text-gold transition-colors"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                {sidebarOpen ? 'Sakrij filtere' : 'Prikaži filtere'}
              </button>

              <span className="text-[11px] tracking-widest text-taupe uppercase hidden sm:block">
                {filtered.length} {filtered.length === 1 ? 'artikal' : 'artikala'}
              </span>
            </div>
          </div>
        </div>

        {/* ── Main layout: sidebar + grid ─────────────────────── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-0 lg:gap-10">

            {/* ── LEFT SIDEBAR (desktop) ─────────────────────── */}
            <div className="hidden lg:block flex-shrink-0">
              <AnimatePresence initial={false}>
                {sidebarOpen && (
                  <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: '10rem', opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <aside className="flex flex-col w-40 pt-8 pr-6 border-r border-soft-gray sticky top-24 self-start h-[calc(100vh-6rem)] overflow-y-auto">

                      {/* Categories */}
                      <div className="mb-6">
                        <span className="text-[10px] font-medium tracking-[0.25em] uppercase text-taupe block mb-4">
                          Kategorije
                        </span>
                        <nav className="flex flex-col">
                          {allCategories.map((cat) => {
                            const active = selectedCategory === cat.slug;
                            return (
                              <button
                                key={cat.slug}
                                onClick={() => setSelectedCategory(cat.slug)}
                                className={`text-left py-2.5 text-sm transition-all duration-200 flex items-center gap-3 group ${
                                  active
                                    ? 'text-charcoal font-medium'
                                    : 'text-charcoal/50 hover:text-charcoal'
                                }`}
                              >
                                <span
                                  className={`block h-[1px] transition-all duration-300 flex-shrink-0 ${
                                    active ? 'w-6 bg-gold' : 'w-0 group-hover:w-4 bg-charcoal/30'
                                  }`}
                                />
                                {cat.name}
                              </button>
                            );
                          })}
                        </nav>
                      </div>

                      {/* Sort */}
                      <div>
                        <span className="text-[10px] font-medium tracking-[0.25em] uppercase text-taupe block mb-4">
                          Sortiranje
                        </span>
                        <div className="flex flex-col gap-1">
                          {sortOptions.map((opt) => (
                            <button
                              key={opt.value}
                              onClick={() => setSortBy(opt.value)}
                              className={`text-left py-2 text-sm transition-colors duration-200 flex items-center gap-3 group ${
                                sortBy === opt.value
                                  ? 'text-charcoal font-medium'
                                  : 'text-charcoal/50 hover:text-charcoal'
                              }`}
                            >
                              <span
                                className={`block h-[1px] transition-all duration-300 flex-shrink-0 ${
                                  sortBy === opt.value ? 'w-4 bg-gold' : 'w-0 group-hover:w-3 bg-charcoal/30'
                                }`}
                              />
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </aside>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* ── RIGHT: Title + Grid ─────────────────────────── */}
            <div className="flex-1 min-w-0 pt-10 pb-24">

              {/* Page title row */}
              <div className="flex items-end justify-between mb-10 md:mb-14">
                <div>
                  <motion.h1
                    key={activeCategoryName}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45 }}
                    className="font-serif text-4xl md:text-5xl text-charcoal leading-tight"
                  >
                    {activeCategoryName}
                  </motion.h1>
                  <p className="mt-2 text-xs tracking-widest uppercase text-taupe lg:hidden">
                    {filtered.length} artikala
                  </p>
                </div>

                {/* Mobile controls */}
                <div className="flex items-center gap-4 lg:hidden">
                  <button
                    onClick={() => setShowMobileFilter(true)}
                    className="flex items-center gap-1.5 text-[11px] tracking-widest uppercase text-charcoal hover:text-gold transition-colors"
                  >
                    <SlidersHorizontal className="w-4 h-4" />
                    Filteri
                  </button>
                  <div className="relative">
                    <button
                      onClick={() => setSortOpen(!sortOpen)}
                      className="flex items-center gap-1.5 text-[11px] tracking-widest uppercase text-charcoal hover:text-gold transition-colors"
                    >
                      <ArrowUpDown className="w-3.5 h-3.5" />
                      Sort
                    </button>
                    {sortOpen && (
                      <div className="absolute right-0 top-full mt-2 bg-cream border border-soft-gray shadow-xl z-30 min-w-[200px]">
                        {sortOptions.map((opt) => (
                          <button
                            key={opt.value}
                            onClick={() => { setSortBy(opt.value); setSortOpen(false); }}
                            className={`block w-full text-left px-5 py-3.5 text-[11px] tracking-widest uppercase transition-colors hover:bg-soft-gray/40 ${
                              sortBy === opt.value ? 'text-gold' : 'text-charcoal'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Product Grid */}
              <AnimatePresence mode="wait">
                {filtered.length === 0 ? (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-32"
                  >
                    <p className="font-serif text-2xl text-charcoal/40 mb-6">
                      Nema artikala u ovoj kategoriji
                    </p>
                    <button
                      onClick={() => { setSelectedCategory('sve'); setSortBy('default'); }}
                      className="text-[11px] tracking-widest uppercase text-gold border-b border-gold pb-0.5"
                    >
                      Prikaži sve
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key={selectedCategory + sortBy}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.35 }}
                    className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-14 md:gap-x-8"
                  >
                    {filtered.map((product, index) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.4) }}
                        className="group"
                      >
                        <Link to={`/proizvod/${product.id}`} className="block">
                          {/* Image */}
                          <div className="relative aspect-[3/4] overflow-hidden mb-4 bg-soft-gray">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                            />

                            {/* Gradient overlay on hover */}
                            <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-colors duration-500" />

                            {/* Tags */}
                            <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                              {product.isNew && (
                                <span className="bg-gold text-white text-[9px] font-medium tracking-[0.15em] uppercase px-2.5 py-1">
                                  Novo
                                </span>
                              )}
                              {!product.inStock && (
                                <span className="bg-charcoal/75 text-white text-[9px] font-medium tracking-[0.15em] uppercase px-2.5 py-1">
                                  Rasprodano
                                </span>
                              )}
                            </div>

                            {/* Wishlist icon */}
                            <button
                              onClick={(e) => { e.preventDefault(); toggleItem(product); }}
                              className="absolute top-3 right-3 p-2.5 bg-cream/0 group-hover:bg-cream/80 text-charcoal opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-cream"
                              aria-label="Lista želja"
                            >
                              <Heart
                                className={`w-4 h-4 transition-colors ${
                                  isWishlisted(product.id) ? 'fill-gold text-gold' : ''
                                }`}
                              />
                            </button>

                            {/* CTA strip */}
                            <div className="absolute bottom-0 left-0 w-full translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
                              <div className="bg-cream/95 backdrop-blur-sm py-3 text-center">
                                <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-charcoal">
                                  Pogledaj Artikal
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Product info */}
                          <div>
                            <p className="text-[10px] tracking-widest uppercase text-taupe mb-1">
                              {product.category}
                            </p>
                            <h3 className="font-serif text-[17px] text-charcoal leading-snug mb-1.5">
                              {product.name}
                            </h3>
                            <span className="text-sm text-taupe font-light">{product.price}</span>
                          </div>
                        </Link>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </main>

      {/* ── Mobile Filter/Sort Drawer ────────────────────────── */}
      <AnimatePresence>
        {showMobileFilter && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-charcoal/25 backdrop-blur-[2px] z-50 lg:hidden"
              onClick={() => setShowMobileFilter(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.35, ease: 'easeInOut' }}
              className="fixed top-0 left-0 h-full w-72 bg-cream z-50 p-8 shadow-2xl lg:hidden flex flex-col"
            >
              <div className="flex justify-between items-center mb-10">
                <span className="font-serif text-2xl text-charcoal">Filteri</span>
                <button onClick={() => setShowMobileFilter(false)} className="text-charcoal hover:text-gold transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mb-10">
                <span className="text-[10px] font-medium tracking-[0.25em] uppercase text-taupe block mb-5">
                  Kategorija
                </span>
                <div className="flex flex-col">
                  {allCategories.map((cat) => {
                    const active = selectedCategory === cat.slug;
                    return (
                      <button
                        key={cat.slug}
                        onClick={() => { setSelectedCategory(cat.slug); setShowMobileFilter(false); }}
                        className={`text-left py-3 text-sm border-b border-soft-gray/60 transition-colors flex items-center gap-3 ${
                          active ? 'text-charcoal font-medium' : 'text-charcoal/55 hover:text-charcoal'
                        }`}
                      >
                        {active && <span className="w-4 h-[1px] bg-gold flex-shrink-0" />}
                        {cat.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="text-[10px] font-medium tracking-[0.25em] uppercase text-taupe block mb-5">
                  Sortiranje
                </span>
                <div className="flex flex-col">
                  {sortOptions.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => { setSortBy(opt.value); setShowMobileFilter(false); }}
                      className={`text-left py-3 text-sm border-b border-soft-gray/60 transition-colors flex items-center gap-3 ${
                        sortBy === opt.value ? 'text-charcoal font-medium' : 'text-charcoal/55 hover:text-charcoal'
                      }`}
                    >
                      {sortBy === opt.value && <span className="w-4 h-[1px] bg-gold flex-shrink-0" />}
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
