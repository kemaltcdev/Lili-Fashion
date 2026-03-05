import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { KolekcijePage } from './pages/KolekcijePage';
import { KorpaPage } from './pages/KorpaPage';
import { KasaPage } from './pages/KasaPage';
import { PotvrдаPage } from './pages/PotvrдаPage';
import { ListaZeljaPage } from './pages/ListaZeljaPage';
import { ONamaPage } from './pages/ONamaPage';
import { LookbookPage } from './pages/LookbookPage';
import { KontaktPage } from './pages/KontaktPage';
import { FAQPage } from './pages/FAQPage';
import { DostavaPage } from './pages/DostavaPage';
import { VelicineGuidePage } from './pages/VelicineGuidePage';

export function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <WishlistProvider>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/proizvod/:id" element={<ProductDetailPage />} />
            <Route path="/kolekcije" element={<KolekcijePage />} />
            <Route path="/kolekcije/:kategorija" element={<KolekcijePage />} />
            <Route path="/korpa" element={<KorpaPage />} />
            <Route path="/kasa" element={<KasaPage />} />
            <Route path="/potvrda" element={<PotvrдаPage />} />
            <Route path="/lista-zelja" element={<ListaZeljaPage />} />
            <Route path="/o-nama" element={<ONamaPage />} />
            <Route path="/lookbook" element={<LookbookPage />} />
            <Route path="/kontakt" element={<KontaktPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/dostava-povrati" element={<DostavaPage />} />
            <Route path="/vodic-velicine" element={<VelicineGuidePage />} />
          </Routes>
        </WishlistProvider>
      </CartProvider>
    </BrowserRouter>
  );
}
