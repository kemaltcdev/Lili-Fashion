import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { useCart } from '../context/CartContext';

export function KorpaPage() {
  const { items, removeItem, updateQuantity, totalItems, totalPrice } = useCart();
  const navigate = useNavigate();

  const formatPrice = (val: number) =>
    val.toLocaleString('bs-BA', { minimumFractionDigits: 0 }) + ' KM';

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
            <ShoppingBag className="w-16 h-16 text-soft-gray mx-auto mb-6" />
            <h1 className="font-serif text-3xl text-charcoal mb-4">Vaša korpa je prazna</h1>
            <p className="text-charcoal/60 font-light mb-8">
              Otkrijte naše kolekcije i pronađite savršen komad za vas.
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
        {/* Header */}
        <div className="bg-charcoal py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="font-serif text-4xl text-cream">Vaša Korpa</h1>
            <p className="mt-2 text-cream/60 text-sm font-light">
              {totalItems} {totalItems === 1 ? 'artikal' : 'artikala'}
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-0 divide-y divide-soft-gray">
              {items.map((item, index) => (
                <motion.div
                  key={`${item.product.id}-${item.size}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex gap-5 py-8"
                >
                  {/* Image */}
                  <Link to={`/proizvod/${item.product.id}`} className="flex-shrink-0">
                    <div className="w-24 sm:w-32 aspect-[3/4] overflow-hidden bg-soft-gray">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </Link>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <span className="text-[10px] tracking-widest uppercase text-taupe">
                          {item.product.category}
                        </span>
                        <h3 className="font-serif text-lg text-charcoal mt-0.5">
                          {item.product.name}
                        </h3>
                        <p className="text-xs text-taupe mt-1 tracking-widest">
                          Veličina: {item.size}
                        </p>
                      </div>
                      <button
                        onClick={() => removeItem(item.product.id, item.size)}
                        className="text-taupe hover:text-charcoal transition-colors flex-shrink-0"
                        aria-label="Ukloni"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      {/* Quantity */}
                      <div className="flex items-center border border-soft-gray">
                        <button
                          onClick={() =>
                            item.quantity > 1
                              ? updateQuantity(item.product.id, item.size, item.quantity - 1)
                              : removeItem(item.product.id, item.size)
                          }
                          className="w-9 h-9 flex items-center justify-center text-charcoal hover:text-gold transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-10 text-center text-sm font-medium text-charcoal">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                          className="w-9 h-9 flex items-center justify-center text-charcoal hover:text-gold transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Price */}
                      <span className="font-light text-charcoal">
                        {formatPrice(item.product.priceValue * item.quantity)}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-pure-white p-5 sm:p-8 sticky top-28">
                <h2 className="font-serif text-xl text-charcoal mb-6">Pregled Narudžbe</h2>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-charcoal/70 font-light">Međuzbir</span>
                    <span className="text-charcoal">{formatPrice(totalPrice)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-charcoal/70 font-light">Dostava</span>
                    <span className="text-charcoal">
                      {totalPrice >= 500 ? 'Besplatno' : formatPrice(15)}
                    </span>
                  </div>
                  {totalPrice < 500 && (
                    <p className="text-xs text-taupe">
                      Dodajte još {formatPrice(500 - totalPrice)} za besplatnu dostavu
                    </p>
                  )}
                </div>

                <div className="border-t border-soft-gray pt-5 mb-8">
                  <div className="flex justify-between">
                    <span className="font-medium tracking-widest uppercase text-xs text-charcoal">
                      Ukupno
                    </span>
                    <span className="font-serif text-xl text-charcoal">
                      {formatPrice(totalPrice >= 500 ? totalPrice : totalPrice + 15)}
                    </span>
                  </div>
                  <p className="text-xs text-taupe mt-1">PDV uključen</p>
                </div>

                <button
                  onClick={() => navigate('/kasa')}
                  className="w-full bg-gold text-white py-4 text-xs font-medium tracking-[0.2em] uppercase hover:bg-charcoal transition-colors duration-300 flex items-center justify-center gap-2"
                >
                  Nastavi na Plaćanje
                  <ArrowRight className="w-4 h-4" />
                </button>

                <Link
                  to="/kolekcije"
                  className="block text-center mt-4 text-xs tracking-widest uppercase text-taupe hover:text-gold transition-colors"
                >
                  Nastavi kupovinu
                </Link>

                {/* Trust badges */}
                <div className="mt-8 pt-6 border-t border-soft-gray space-y-2">
                  {['Sigurno plaćanje', 'Besplatni povrat 30 dana', 'Autentičnost zagarantovana'].map(
                    (text) => (
                      <p key={text} className="text-xs text-charcoal/50 flex items-center gap-2">
                        <span className="w-1 h-1 bg-gold rounded-full flex-shrink-0" />
                        {text}
                      </p>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
