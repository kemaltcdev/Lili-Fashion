import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Check } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { useCart } from '../context/CartContext';

type Step = 1 | 2 | 3;

const STEPS = ['Podaci', 'Dostava', 'Plaćanje'];

function InputField({
  label, name, type = 'text', value, onChange, required = true, placeholder = '',
}: {
  label: string; name: string; type?: string; value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean; placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-xs font-medium tracking-widest uppercase text-charcoal mb-2">
        {label}{required && ' *'}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className="w-full border-b border-charcoal/30 bg-transparent py-3 text-charcoal placeholder-charcoal/40 focus:outline-none focus:border-gold transition-colors font-light text-sm"
      />
    </div>
  );
}

export function KasaPage() {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>(1);

  const [form, setForm] = useState({
    ime: '', prezime: '', email: '', telefon: '',
    adresa: '', grad: '', postanski: '', drzava: 'Bosna i Hercegovina',
    dostavaMetoda: 'standard',
    kartaImePrezime: '', kartaBroj: '', kartaIstice: '', kartaCVV: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = () => {
    clearCart();
    navigate('/potvrda', {
      state: {
        orderNumber: 'LF-' + Math.floor(100000 + Math.random() * 900000),
        email: form.email,
        ime: form.ime,
      },
    });
  };

  const formatPrice = (val: number) =>
    val.toLocaleString('bs-BA') + ' KM';

  const shippingCost = form.dostavaMetoda === 'express' ? 35 : totalPrice >= 500 ? 0 : 15;
  const grandTotal = totalPrice + shippingCost;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-cream flex flex-col">
        <Navbar />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-serif text-3xl text-charcoal mb-4">Korpa je prazna</h1>
            <Link to="/kolekcije" className="text-gold text-xs tracking-widest uppercase border-b border-gold pb-1">
              Istraži Kolekciju
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <Navbar />

      <main className="flex-grow pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

          {/* Progress */}
          <div className="flex items-center justify-center mb-12">
            {STEPS.map((label, i) => {
              const s = (i + 1) as Step;
              const done = step > s;
              const active = step === s;
              return (
                <React.Fragment key={label}>
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-colors ${
                        done ? 'bg-gold text-white' : active ? 'bg-charcoal text-white' : 'bg-soft-gray text-taupe'
                      }`}
                    >
                      {done ? <Check className="w-4 h-4" /> : s}
                    </div>
                    <span className={`mt-1 text-[10px] tracking-widest uppercase ${active ? 'text-charcoal' : 'text-taupe'}`}>
                      {label}
                    </span>
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className={`h-[1px] w-16 sm:w-24 mx-2 mt-[-16px] ${step > s ? 'bg-gold' : 'bg-soft-gray'}`} />
                  )}
                </React.Fragment>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <AnimatePresence mode="wait">
                {/* STEP 1 — Lični podaci */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h2 className="font-serif text-2xl text-charcoal mb-8">Lični Podaci</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                      <InputField label="Ime" name="ime" value={form.ime} onChange={handleChange} />
                      <InputField label="Prezime" name="prezime" value={form.prezime} onChange={handleChange} />
                      <InputField label="Email adresa" name="email" type="email" value={form.email} onChange={handleChange} />
                      <InputField label="Telefon" name="telefon" type="tel" value={form.telefon} onChange={handleChange} />
                    </div>
                    <h2 className="font-serif text-2xl text-charcoal mb-8">Adresa Dostave</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="sm:col-span-2">
                        <InputField label="Adresa" name="adresa" value={form.adresa} onChange={handleChange} placeholder="Ulica i broj" />
                      </div>
                      <InputField label="Grad" name="grad" value={form.grad} onChange={handleChange} />
                      <InputField label="Poštanski broj" name="postanski" value={form.postanski} onChange={handleChange} />
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-medium tracking-widest uppercase text-charcoal mb-2">Država *</label>
                        <select
                          name="drzava"
                          value={form.drzava}
                          onChange={handleChange}
                          className="w-full border-b border-charcoal/30 bg-transparent py-3 text-charcoal focus:outline-none focus:border-gold transition-colors font-light text-sm"
                        >
                          {['Bosna i Hercegovina', 'Hrvatska', 'Srbija', 'Crna Gora', 'Slovenija'].map((d) => (
                            <option key={d}>{d}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <button
                      onClick={() => setStep(2)}
                      className="mt-10 w-full sm:w-auto flex items-center justify-center gap-2 bg-charcoal text-white px-10 py-4 text-xs font-medium tracking-[0.2em] uppercase hover:bg-gold transition-colors duration-300"
                    >
                      Nastavi na dostavu
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </motion.div>
                )}

                {/* STEP 2 — Metoda dostave */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h2 className="font-serif text-2xl text-charcoal mb-8">Metoda Dostave</h2>
                    <div className="space-y-4">
                      {[
                        { value: 'standard', label: 'Standardna dostava', desc: '2–4 radna dana', price: totalPrice >= 500 ? 'Besplatno' : '15 KM' },
                        { value: 'express', label: 'Express dostava', desc: '1–2 radna dana', price: '35 KM' },
                      ].map((opt) => (
                        <label
                          key={opt.value}
                          className={`flex items-center justify-between p-5 border cursor-pointer transition-colors ${
                            form.dostavaMetoda === opt.value ? 'border-charcoal bg-charcoal/5' : 'border-soft-gray hover:border-charcoal/50'
                          }`}
                        >
                          <div className="flex items-center gap-4">
                            <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                              form.dostavaMetoda === opt.value ? 'border-charcoal' : 'border-soft-gray'
                            }`}>
                              {form.dostavaMetoda === opt.value && <div className="w-2 h-2 rounded-full bg-charcoal" />}
                            </div>
                            <div>
                              <p className="text-sm font-medium text-charcoal">{opt.label}</p>
                              <p className="text-xs text-taupe">{opt.desc}</p>
                            </div>
                          </div>
                          <span className="text-sm text-charcoal font-light">{opt.price}</span>
                          <input type="radio" name="dostavaMetoda" value={opt.value} className="hidden"
                            onChange={handleChange} />
                        </label>
                      ))}
                    </div>
                    <div className="flex gap-4 mt-10">
                      <button onClick={() => setStep(1)}
                        className="flex-1 sm:flex-none px-8 py-4 border border-charcoal text-xs font-medium tracking-[0.2em] uppercase text-charcoal hover:bg-charcoal hover:text-white transition-colors">
                        Nazad
                      </button>
                      <button onClick={() => setStep(3)}
                        className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-charcoal text-white px-10 py-4 text-xs font-medium tracking-[0.2em] uppercase hover:bg-gold transition-colors duration-300">
                        Nastavi na plaćanje
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* STEP 3 — Plaćanje */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h2 className="font-serif text-2xl text-charcoal mb-8">Podaci o Kartici</h2>
                    <div className="grid grid-cols-1 gap-6">
                      <InputField label="Ime i prezime na kartici" name="kartaImePrezime" value={form.kartaImePrezime} onChange={handleChange} />
                      <InputField label="Broj kartice" name="kartaBroj" value={form.kartaBroj} onChange={handleChange} placeholder="1234 5678 9012 3456" />
                      <div className="grid grid-cols-2 gap-6">
                        <InputField label="Datum isteka" name="kartaIstice" value={form.kartaIstice} onChange={handleChange} placeholder="MM/GG" />
                        <InputField label="CVV" name="kartaCVV" value={form.kartaCVV} onChange={handleChange} placeholder="123" />
                      </div>
                    </div>
                    <div className="mt-8 p-4 bg-soft-gray/40 border border-soft-gray">
                      <p className="text-xs text-taupe leading-relaxed">
                        Vaši podaci su zaštićeni SSL enkripcijom. Ne čuvamo podatke o kartici.
                      </p>
                    </div>
                    <div className="flex gap-4 mt-10">
                      <button onClick={() => setStep(2)}
                        className="flex-1 sm:flex-none px-8 py-4 border border-charcoal text-xs font-medium tracking-[0.2em] uppercase text-charcoal hover:bg-charcoal hover:text-white transition-colors">
                        Nazad
                      </button>
                      <button onClick={handleSubmit}
                        className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-gold text-white px-10 py-4 text-xs font-medium tracking-[0.2em] uppercase hover:bg-charcoal transition-colors duration-300">
                        Potvrdi narudžbu — {formatPrice(grandTotal)}
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-pure-white p-6 sticky top-28">
                <h3 className="font-serif text-lg text-charcoal mb-5">Vaša narudžba</h3>
                <div className="space-y-4 mb-5">
                  {items.map((item) => (
                    <div key={`${item.product.id}-${item.size}`} className="flex gap-3">
                      <div className="w-14 aspect-[3/4] bg-soft-gray overflow-hidden flex-shrink-0">
                        <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-medium text-charcoal">{item.product.name}</p>
                        <p className="text-xs text-taupe">Vel. {item.size} · Kom. {item.quantity}</p>
                        <p className="text-xs text-charcoal mt-1">{formatPrice(item.product.priceValue * item.quantity)}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-soft-gray pt-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-charcoal/70 font-light">Međuzbir</span>
                    <span>{formatPrice(totalPrice)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-charcoal/70 font-light">Dostava</span>
                    <span>{shippingCost === 0 ? 'Besplatno' : formatPrice(shippingCost)}</span>
                  </div>
                  <div className="flex justify-between font-medium pt-2 border-t border-soft-gray">
                    <span className="text-xs tracking-widest uppercase">Ukupno</span>
                    <span className="font-serif text-lg">{formatPrice(grandTotal)}</span>
                  </div>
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
