import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, ChevronDown, ChevronLeft, ArrowRight } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

function AccordionItem({ title, content }: { title: string; content: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-t border-soft-gray">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center py-5 text-left group"
      >
        <span className="text-xs font-medium tracking-[0.15em] uppercase text-charcoal group-hover:text-gold transition-colors">
          {title}
        </span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3 }}>
          <ChevronDown className="w-4 h-4 text-taupe" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-sm text-charcoal/70 font-light leading-relaxed whitespace-pre-line">
              {content}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === Number(id));

  const { addItem } = useCart();
  const { toggleItem, isWishlisted } = useWishlist();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [addedToBag, setAddedToBag] = useState(false);
  const [sizeError, setSizeError] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen bg-cream flex flex-col">
        <Navbar />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-serif text-4xl text-charcoal mb-4">Artikal nije pronađen</h1>
            <Link
              to="/kolekcije"
              className="text-xs font-medium tracking-widest uppercase text-gold hover:text-charcoal transition-colors border-b border-gold hover:border-charcoal pb-1"
            >
              Povratak na kolekciju
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const wishlisted = isWishlisted(product.id);
  const relatedProducts = products.filter((p) => p.id !== product.id).slice(0, 3);

  const handleAddToBag = () => {
    if (!selectedSize) {
      setSizeError(true);
      setTimeout(() => setSizeError(false), 2000);
      return;
    }
    addItem(product, selectedSize);
    setAddedToBag(true);
    setTimeout(() => setAddedToBag(false), 2000);
  };

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <Navbar />

      <main className="flex-grow pt-24">
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav className="flex items-center space-x-2 text-xs tracking-widest uppercase">
            <Link to="/" className="text-taupe hover:text-gold transition-colors">Početna</Link>
            <span className="text-soft-gray">/</span>
            <Link to="/kolekcije" className="text-taupe hover:text-gold transition-colors">Kolekcija</Link>
            <span className="text-soft-gray">/</span>
            <Link to={`/kolekcije/${product.categorySlug}`} className="text-taupe hover:text-gold transition-colors">
              {product.category}
            </Link>
            <span className="text-soft-gray">/</span>
            <span className="text-charcoal">{product.name}</span>
          </nav>
        </div>

        {/* Product Layout */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">

            {/* LEFT — Image Gallery */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              {/* Main Image */}
              <div className="relative aspect-[3/4] overflow-hidden bg-soft-gray group mb-4">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={selectedImage}
                    src={product.images[selectedImage]}
                    alt={product.name}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                  />
                </AnimatePresence>

                {/* Tags */}
                <div className="absolute top-4 left-4 flex flex-col gap-1">
                  {product.isNew && (
                    <span className="bg-gold text-white text-[10px] tracking-widest uppercase px-2 py-1">
                      Novo
                    </span>
                  )}
                  {!product.inStock && (
                    <span className="bg-charcoal/80 text-white text-[10px] tracking-widest uppercase px-2 py-1">
                      Rasprodano
                    </span>
                  )}
                </div>

                {/* Wishlist button overlay */}
                <button
                  onClick={() => toggleItem(product)}
                  className="absolute top-4 right-4 p-3 bg-cream/90 backdrop-blur-sm hover:bg-cream transition-colors"
                  aria-label="Lista želja"
                >
                  <Heart
                    className={`w-5 h-5 transition-colors ${wishlisted ? 'fill-gold text-gold' : 'text-charcoal'}`}
                  />
                </button>
              </div>

              {/* Thumbnails */}
              <div className="grid grid-cols-4 gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`relative aspect-square overflow-hidden transition-all duration-300 ${
                      selectedImage === i
                        ? 'ring-1 ring-charcoal ring-offset-2'
                        : 'opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover object-center" />
                  </button>
                ))}
              </div>
            </motion.div>

            {/* RIGHT — Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
              className="flex flex-col"
            >
              <span className="text-xs font-medium tracking-[0.2em] uppercase text-taupe mb-4">
                {product.category}
              </span>
              <h1 className="font-serif text-4xl md:text-5xl text-charcoal leading-tight mb-4">
                {product.name}
              </h1>
              <div className="mb-8">
                <span className="text-2xl font-light text-gold tracking-wide">{product.price}</span>
                <span className="ml-3 text-xs text-taupe tracking-widest">PDV uključen</span>
              </div>
              <div className="h-[1px] bg-soft-gray mb-8" />
              <p className="text-sm text-charcoal/75 font-light leading-relaxed mb-8">
                {product.description}
              </p>

              {/* Size Selector */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                  <span className={`text-xs font-medium tracking-[0.15em] uppercase ${sizeError ? 'text-red-500' : 'text-charcoal'}`}>
                    {sizeError ? 'Odaberite veličinu *' : 'Veličina'}
                  </span>
                  <Link
                    to="/vodic-velicine"
                    className="text-xs tracking-widest text-taupe hover:text-gold transition-colors underline underline-offset-2"
                  >
                    Vodič za veličine
                  </Link>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => { setSelectedSize(size); setSizeError(false); }}
                      className={`w-12 h-12 text-xs font-medium tracking-widest transition-all duration-200 ${
                        selectedSize === size
                          ? 'bg-charcoal text-white'
                          : sizeError
                          ? 'border border-red-300 text-charcoal hover:border-charcoal'
                          : 'border border-soft-gray text-charcoal hover:border-charcoal'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mb-10">
                <motion.button
                  onClick={handleAddToBag}
                  whileTap={{ scale: 0.98 }}
                  disabled={!product.inStock}
                  className={`flex-1 flex items-center justify-center gap-3 py-4 px-8 text-xs font-medium tracking-[0.2em] uppercase transition-colors duration-300 ${
                    !product.inStock
                      ? 'bg-soft-gray text-taupe cursor-not-allowed'
                      : addedToBag
                      ? 'bg-charcoal text-white'
                      : 'bg-gold text-white hover:bg-charcoal'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  {!product.inStock ? 'Rasprodano' : addedToBag ? 'Dodano u korpu ✓' : 'Dodaj u korpu'}
                </motion.button>

                <button
                  onClick={() => toggleItem(product)}
                  className={`flex items-center justify-center gap-2 py-4 px-6 text-xs font-medium tracking-[0.2em] uppercase border transition-colors duration-300 ${
                    wishlisted
                      ? 'border-gold text-gold'
                      : 'border-charcoal text-charcoal hover:border-gold hover:text-gold'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${wishlisted ? 'fill-gold' : ''}`} />
                  <span className="hidden sm:inline">{wishlisted ? 'Sačuvano' : 'Sačuvaj'}</span>
                </button>
              </div>

              {/* Accordion Details */}
              <div className="border-b border-soft-gray">
                <AccordionItem title="Opis" content={product.description} />
                <AccordionItem title="Materijal & Njega" content={`${product.material}\n\n${product.care}`} />
                <AccordionItem title="Dostava & Povrati" content={product.shipping} />
              </div>

              {/* Back link */}
              <div className="mt-10">
                <Link
                  to="/kolekcije"
                  className="inline-flex items-center gap-2 text-xs font-medium tracking-widest uppercase text-taupe hover:text-gold transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Nazad na kolekciju
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Related Products */}
        <section className="bg-pure-white py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-12">
              <h2 className="font-serif text-3xl text-charcoal">Možda će vam se svidjeti</h2>
              <Link
                to="/kolekcije"
                className="hidden md:inline-flex items-center gap-2 text-xs font-medium tracking-widest uppercase text-charcoal hover:text-gold transition-colors border-b border-charcoal hover:border-gold pb-1"
              >
                Pogledaj Sve <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-12">
              {relatedProducts.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group cursor-pointer"
                >
                  <Link to={`/proizvod/${item.id}`}>
                    <div className="relative aspect-[3/4] overflow-hidden mb-4 bg-soft-gray">
                      <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} transition-transform duration-700 ease-out group-hover:scale-105`}>
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover object-center" />
                      </div>
                      <div className="absolute inset-0 bg-charcoal/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
                        <span className="block w-full bg-white/95 backdrop-blur-sm text-charcoal py-3 text-xs font-medium tracking-widest uppercase text-center">
                          Pogledaj Artikal
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-serif text-lg text-charcoal mb-1">{item.name}</h3>
                        <span className="text-sm text-taupe">{item.price}</span>
                      </div>
                    </div>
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
