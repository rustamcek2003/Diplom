
import React from 'react';
import { NAV_ITEMS } from '../constants';

const Navbar: React.FC = () => {
  return (
    <nav className="bg-[#1A1A1A] text-white hidden md:block">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-center h-12 gap-8 lg:gap-12">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="text-sm font-medium hover:text-[#FF6B00] transition-colors"
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
