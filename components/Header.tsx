
import React, { useState } from 'react';
import { SearchIcon, HeartIcon, CartIcon, UserIcon, MenuIcon } from './Icons';

interface HeaderProps {
  onMenuToggle: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuToggle }) => {
  return (
    <header className="bg-white sticky top-0 z-40 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 h-16 md:h-20 flex items-center justify-between gap-4">
        {/* Logo and Mobile Menu Button */}
        <div className="flex items-center gap-2">
          <button 
            onClick={onMenuToggle}
            className="p-2 md:hidden text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <MenuIcon />
          </button>
          <div className="text-2xl md:text-3xl font-bold text-[#FF6B00]">Handmade</div>
        </div>

        {/* Search Bar - Hidden on small mobile, visible on tablet+ */}
        <div className="hidden sm:flex flex-1 max-w-xl relative">
          <input
            type="text"
            placeholder="Istalgan narsani qidirish"
            className="w-full pl-4 pr-12 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6B00]/20 focus:border-[#FF6B00] transition-all"
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
            <SearchIcon />
          </button>
        </div>

        {/* User Menu */}
        <div className="flex items-center gap-2 md:gap-6">
          <button className="flex flex-col items-center group">
            <UserIcon className="w-6 h-6 text-gray-700 group-hover:text-[#FF6B00] transition-colors" />
            <span className="text-[11px] font-medium text-gray-600 group-hover:text-[#FF6B00] hidden md:block">Kirish</span>
          </button>
          <button className="flex flex-col items-center group">
            <HeartIcon className="w-6 h-6 text-gray-700 group-hover:text-[#FF6B00] transition-colors" />
            <span className="text-[11px] font-medium text-gray-600 group-hover:text-[#FF6B00] hidden md:block">Saralangan</span>
          </button>
          <button className="flex flex-col items-center group">
            <CartIcon className="w-6 h-6 text-gray-700 group-hover:text-[#FF6B00] transition-colors" />
            <span className="text-[11px] font-medium text-gray-600 group-hover:text-[#FF6B00] hidden md:block">Savat</span>
          </button>
        </div>
      </div>
      
      {/* Mobile Search - Only visible on smallest screens */}
      <div className="sm:hidden px-4 pb-3">
        <div className="relative">
          <input
            type="text"
            placeholder="Istalgan narsani qidirish"
            className="w-full pl-4 pr-12 py-2 border border-gray-300 rounded-lg focus:outline-none"
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
            <SearchIcon />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
