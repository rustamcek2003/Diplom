
import React, { useState } from 'react';
import Header from './components/Header';
import Navbar from './components/Navbar';
import MobileMenu from './components/MobileMenu';
import Banner from './components/Banner';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';
import { MOCK_PRODUCTS } from './constants';

const App: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Dynamic Header */}
      <Header onMenuToggle={() => setIsMobileMenuOpen(true)} />
      
      {/* Desktop Navigation */}
      <Navbar />

      {/* Mobile Drawer */}
      <MobileMenu 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)} 
      />

      <main className="flex-grow">
        {/* Promotional Section */}
        <Banner />

        {/* Product Catalog Grid */}
        <section className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-6">
            {MOCK_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          {/* Pagination/Load More */}
          <div className="flex justify-center mt-12">
            <button className="px-12 py-3 border-2 border-[#7C3AED] text-[#7C3AED] font-bold rounded-xl hover:bg-[#7C3AED] hover:text-white transition-all">
              Ko'proq ko'rsatish
            </button>
          </div>
        </section>
      </main>

      {/* Structured Footer */}
      <Footer />
      
      {/* Mobile Sticky CTA (Optional for e-commerce apps) */}
      <div className="md:hidden sticky bottom-0 bg-white border-t border-gray-200 px-4 py-3 flex justify-between items-center z-30">
        <button className="flex flex-col items-center">
          <span className="text-xl">🏠</span>
          <span className="text-[10px] font-bold text-gray-500">Asosiy</span>
        </button>
        <button className="flex flex-col items-center">
          <span className="text-xl">🔍</span>
          <span className="text-[10px] font-bold text-gray-500">Qidiruv</span>
        </button>
        <button className="flex flex-col items-center">
          <span className="text-xl">🛒</span>
          <span className="text-[10px] font-bold text-gray-500">Savat</span>
        </button>
        <button className="flex flex-col items-center">
          <span className="text-xl">♥</span>
          <span className="text-[10px] font-bold text-gray-500">Saralangan</span>
        </button>
        <button className="flex flex-col items-center">
          <span className="text-xl">👤</span>
          <span className="text-[10px] font-bold text-gray-500">Profil</span>
        </button>
      </div>
    </div>
  );
};

export default App;
