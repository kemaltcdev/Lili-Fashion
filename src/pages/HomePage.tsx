import React from 'react';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { CategoryShowcase } from '../components/CategoryShowcase';
import { FeaturedProducts } from '../components/FeaturedProducts';
import { LookbookSection } from '../components/LookbookSection';
import { NewsletterSection } from '../components/NewsletterSection';
import { Footer } from '../components/Footer';
export function HomePage() {
  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <CategoryShowcase />
        <FeaturedProducts />
        <LookbookSection />
        <NewsletterSection />
      </main>
      <Footer />
    </div>);

}