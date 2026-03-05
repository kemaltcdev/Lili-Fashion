import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { products } from '../data/products';

const navLinks = [
  { label: 'Sve', href: '/kolekcije' },
  { label: 'Jakne', href: '/kolekcije/jakne' },
  { label: 'Bunde', href: '/kolekcije/bunde' },
  { label: 'Kaputi', href: '/kolekcije/kaputi' },
  { label: 'Kožne Jakne', href: '/kolekcije/kozne-jakne' },
  { label: 'Prirodno Krzno', href: '/kolekcije/prirodno-krzno' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<typeof products>([]);

  const { totalItems } = useCart();
  const { totalItems: wishlistCount } = useWishlist();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const q = searchQuery.toLowerCase();
      setSearchResults(
        products
          .filter((p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q))
          .slice(0, 5)
      );
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate('/kolekcije');
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled ? 'bg-cream/95 backdrop-blur-md shadow-sm' : 'bg-cream/80 backdrop-blur-sm'
        }`}
      >
        {/* ── Desktop navbar ─────────────────────────────── */}
        <div className="hidden md:block border-b border-soft-gray">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-3 items-center py-3">

              {/* Left: Logo */}
              <div>
                <Link to="/" className="flex items-center gap-2.5 hover:opacity-75 transition-opacity w-fit">
                  <img src="/images/lili fashion logo.png" alt="Lili Fashion" className="h-14 w-auto" />
                  <span className="font-serif text-xl tracking-[0.15em] uppercase text-charcoal">
                    Lili Fashion
                  </span>
                </Link>
              </div>

              {/* Center: Nav links */}
              <nav className="flex items-center justify-center gap-7">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    to={link.href}
                    className="text-[11px] font-medium tracking-[0.18em] uppercase text-charcoal hover:text-gold transition-colors relative group whitespace-nowrap"
                  >
                    {link.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full" />
                  </Link>
                ))}
              </nav>

              {/* Right: Icons */}
              <div className="flex items-center justify-end gap-5">
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="text-charcoal hover:text-gold transition-colors"
                  aria-label="Pretraži"
                >
                  <Search className="w-[18px] h-[18px]" />
                </button>

                <Link
                  to="/lista-zelja"
                  className="text-charcoal hover:text-gold transition-colors relative"
                  aria-label="Lista želja"
                >
                  <Heart className="w-[18px] h-[18px]" />
                  {wishlistCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-gold text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-medium">
                      {wishlistCount}
                    </span>
                  )}
                </Link>

                <Link
                  to="/korpa"
                  className="text-charcoal hover:text-gold transition-colors relative"
                  aria-label="Korpa"
                >
                  <ShoppingBag className="w-[18px] h-[18px]" />
                  {totalItems > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-gold text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-medium">
                      {totalItems}
                    </span>
                  )}
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ── Mobile navbar ──────────────────────────────── */}
        <div className="md:hidden border-b border-soft-gray">
          <div className="flex items-center justify-between px-4 py-3">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="text-charcoal hover:text-gold transition-colors"
              aria-label="Otvori meni"
            >
              <Menu className="w-6 h-6" />
            </button>

            <Link to="/" className="flex items-center gap-2 hover:opacity-75 transition-opacity">
              <img src="/images/lili fashion logo.png" alt="Lili Fashion" className="h-10 w-auto" />
              <span className="font-serif text-base tracking-widest uppercase text-charcoal">Lili Fashion</span>
            </Link>

            <div className="flex items-center gap-4">
              <button onClick={() => setIsSearchOpen(true)} className="text-charcoal hover:text-gold transition-colors">
                <Search className="w-5 h-5" />
              </button>
              <Link to="/korpa" className="text-charcoal hover:text-gold transition-colors relative">
                <ShoppingBag className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-gold text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-charcoal/60 backdrop-blur-sm z-[60] flex items-start justify-center pt-24 px-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setIsSearchOpen(false);
                setSearchQuery('');
              }
            }}
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-2xl bg-cream shadow-2xl"
            >
              <form onSubmit={handleSearchSubmit} className="flex items-center px-6 py-5 border-b border-soft-gray">
                <Search className="w-5 h-5 text-taupe mr-4 flex-shrink-0" />
                <input
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Pretraži kolekciju..."
                  className="flex-1 bg-transparent text-charcoal placeholder-taupe focus:outline-none font-light text-base"
                />
                <button type="button" onClick={() => { setIsSearchOpen(false); setSearchQuery(''); }}>
                  <X className="w-5 h-5 text-taupe hover:text-charcoal transition-colors" />
                </button>
              </form>

              {searchResults.length > 0 ? (
                <div className="divide-y divide-soft-gray">
                  {searchResults.map((product) => (
                    <Link
                      key={product.id}
                      to={`/proizvod/${product.id}`}
                      onClick={() => { setIsSearchOpen(false); setSearchQuery(''); }}
                      className="flex items-center gap-4 px-6 py-4 hover:bg-soft-gray/40 transition-colors"
                    >
                      <div className="w-12 h-16 overflow-hidden bg-soft-gray flex-shrink-0">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-charcoal">{product.name}</p>
                        <p className="text-xs text-taupe">{product.category} · {product.price}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : searchQuery.trim().length > 1 ? (
                <p className="px-6 py-5 text-sm text-taupe font-light">
                  Nema rezultata za "{searchQuery}"
                </p>
              ) : (
                <div className="px-6 py-5">
                  <p className="text-xs tracking-widest uppercase text-taupe mb-3">Popularne kategorije</p>
                  <div className="flex flex-wrap gap-2">
                    {['Haljine', 'Jakne', 'Krzneni Kaputi', 'Džemperi'].map((cat) => (
                      <Link
                        key={cat}
                        to="/kolekcije"
                        onClick={() => { setIsSearchOpen(false); setSearchQuery(''); }}
                        className="text-xs tracking-widest uppercase px-3 py-2 border border-soft-gray text-charcoal hover:border-charcoal transition-colors"
                      >
                        {cat}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-charcoal/20 backdrop-blur-sm z-50 md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.4, ease: 'easeInOut' }}
              className="fixed top-0 left-0 h-full w-[80%] max-w-sm bg-cream z-50 p-6 shadow-2xl md:hidden flex flex-col"
            >
              <div className="flex justify-between items-center mb-12">
                <span className="font-serif text-xl tracking-widest uppercase text-charcoal">Meni</span>
                <button onClick={() => setIsMobileMenuOpen(false)} className="text-charcoal hover:text-gold transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="flex flex-col space-y-6 flex-grow">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    to={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-sm font-medium tracking-widest text-charcoal hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="h-[1px] bg-soft-gray" />
                <Link to="/o-nama" onClick={() => setIsMobileMenuOpen(false)} className="text-sm tracking-widest text-charcoal/70 hover:text-gold transition-colors">O Nama</Link>
                <Link to="/lookbook" onClick={() => setIsMobileMenuOpen(false)} className="text-sm tracking-widest text-charcoal/70 hover:text-gold transition-colors">Lookbook</Link>
                <Link to="/kontakt" onClick={() => setIsMobileMenuOpen(false)} className="text-sm tracking-widest text-charcoal/70 hover:text-gold transition-colors">Kontakt</Link>
              </nav>

              <div className="mt-auto pt-8 border-t border-soft-gray flex items-center space-x-6">
                <Link
                  to="/lista-zelja"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center space-x-2 text-sm tracking-widest text-charcoal hover:text-gold transition-colors"
                >
                  <Heart className="w-5 h-5" />
                  <span>LISTA ŽELJA{wishlistCount > 0 ? ` (${wishlistCount})` : ''}</span>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
